using System.Net.Mail;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;
using Microsoft.Extensions.Time.Testing;
using TaskFlow.Data;
using TaskFlow.Measuring;
using TaskFlow.Models;
using TaskFlow.Notifications;
using TaskFlow.Outbox;
using TaskFlow.Settings;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 28: the outbox, with a real database file, a mail server that we play, and a clock that we turn.
[Trait("Req", "NFR-NOTE-2")]
public sealed class OutboxTests : IDisposable
{
    private readonly string _file = Path.Combine(Path.GetTempPath(), $"outbox-{Guid.NewGuid():N}.db");
    private readonly FakeTimeProvider _clock = new(new DateTimeOffset(2027, 1, 4, 9, 0, 0, TimeSpan.Zero));
    private readonly MailServer _server = new();

    public OutboxTests()
    {
        using var db = Db();
        db.Database.Migrate();
    }

    public void Dispose()
    {
        SqliteConnection.ClearAllPools();
        File.Delete(_file);
    }

    private TaskFlowDbContext Db() => new(new DbContextOptionsBuilder<TaskFlowDbContext>().UseSqlite($"Data Source={_file}").Options);

    private async Task<bool> AddAsync(string key)
    {
        using var db = Db();
        return await new EfOutbox(db, _clock).AddAsync(new EmailMessage(key, "ana@example.com", "Hello " + key, "..."));
    }

    private async Task<int> SendAsync(double secondsForOne = 30, CancellationToken stop = default)
    {
        using var db = Db();
        var options = Options.Create(new EmailOptions { Attempts = 4, SecondsForOneEmail = secondsForOne });
        return await new OutboxSender(db, _server, options, _clock, new TaskFlowNumbers(new TestMeters()), NullLogger<OutboxSender>.Instance).SendDueAsync(stop);
    }

    private WaitingEmail Row(string key)
    {
        using var db = Db();
        return db.WaitingEmails.AsNoTracking().Single(e => e.Key == key);
    }

    [Fact]
    public async Task OneKey_IsOneEmail_AndItIsSentOnce()
    {
        Assert.True(await AddAsync("a"));
        Assert.False(await AddAsync("a"));
        Assert.Equal(1, await SendAsync());
        Assert.Equal(0, await SendAsync());
        Assert.Equal(["Hello a"], _server.Sent);
    }

    [Fact]
    public async Task IfTheServerIsDown_ThePausesDouble_UntilItIsBack()
    {
        _server.Failures = 2;
        await AddAsync("a");
        await SendAsync();
        Assert.Equal(0, await TryAfterAsync(29));                  // 30 seconds have not passed yet
        Assert.Equal(1, _server.Calls);
        Assert.Equal(0, await TryAfterAsync(8));                   // 37: the second try fails as well
        Assert.Equal(2, _server.Calls);
        Assert.Equal(0, await TryAfterAsync(59));                  // now the pause is a minute
        Assert.Equal(2, _server.Calls);
        Assert.Equal(1, await TryAfterAsync(14));
        Assert.Equal((2, null), (Row("a").Attempts, Row("a").GivenUpAt));
    }

    private Task<int> TryAfterAsync(int seconds)
    {
        _clock.Advance(TimeSpan.FromSeconds(seconds));
        return SendAsync();
    }

    [Fact]
    public async Task AfterTheLastTry_ItIsPutAside_WithTheReason_AndTheOthersGoOn()
    {
        await AddAsync("a");
        _server.Failures = 99;
        for (int i = 0; i < 6; i++) await TryAfterAsync(3600);
        Assert.Equal(4, _server.Calls);
        Assert.NotNull(Row("a").GivenUpAt);
        Assert.Equal("The mail server does not answer. <- Connection refused", Row("a").LastError);

        _server.Failures = 0;
        await AddAsync("b");
        Assert.Equal(1, await SendAsync());
    }

    [Fact, Trait("Req", "NFR-NOTE-4")]
    public async Task OneThatHangs_GetsItsTime_AndThenTheNextOneIsSent()
    {
        _server.HangsFor = "Hello a";
        await AddAsync("a");
        await AddAsync("b");
        Assert.Equal(1, await SendAsync(secondsForOne: 0.2));
        Assert.Equal(["Hello b"], _server.Sent);
        Assert.StartsWith("No answer within", Row("a").LastError);
    }

    [Fact, Trait("Req", "NFR-NOTE-4")]
    public async Task IfTaskFlowStopsInTheMiddle_NothingIsLost()
    {
        _server.HangsFor = "Hello a";
        await AddAsync("a");
        using var stop = new CancellationTokenSource(200);
        await Assert.ThrowsAnyAsync<OperationCanceledException>(() => SendAsync(stop: stop.Token));

        _server.HangsFor = null;                                   // the next start
        Assert.Equal(1, await SendAsync());
        Assert.Equal(0, Row("a").Attempts);
    }

    [Fact]
    public async Task TwoCopiesOfTaskFlow_SendNothingTwice()
    {
        for (int i = 0; i < 20; i++) await AddAsync($"{i}");
        _server.Takes = TimeSpan.FromMilliseconds(5);
        await Task.WhenAll(Task.Run(() => SendAsync()), Task.Run(() => SendAsync()));
        Assert.Equal(20, _server.Sent.Count);
        Assert.Equal(20, _server.Sent.Distinct().Count());
    }

    [Fact, Trait("Req", "NFR-DATA-1")]
    public async Task CleaningUp_ThrowsAwayOnlyWhatIsOld()
    {
        using var db = Db();
        db.Users.Add(new User { Id = 1, Email = "ana@example.com", DisplayName = "Ana", PasswordHash = "x" });
        db.SavedAnswers.AddRange(
            new SavedAnswer { UserId = 1, Key = "old", CreatedAt = _clock.GetUtcNow().AddHours(-25) },
            new SavedAnswer { UserId = 1, Key = "new", CreatedAt = _clock.GetUtcNow().AddHours(-23) });
        await db.SaveChangesAsync();
        await AddAsync("sent long ago");
        await SendAsync();
        _clock.Advance(TimeSpan.FromDays(31));
        await AddAsync("still waiting");
        db.SavedAnswers.Add(new SavedAnswer { UserId = 1, Key = "newest", CreatedAt = _clock.GetUtcNow() });
        await db.SaveChangesAsync();

        Assert.Equal(1, await CleaningUp.RunAsync(db, _clock.GetUtcNow().AddDays(-31)));       // as it was a month ago: only “old”
        await CleaningUp.RunAsync(db, _clock.GetUtcNow());

        Assert.Equal(["newest"], db.SavedAnswers.Select(a => a.Key).ToList());
        Assert.Equal(["still waiting"], db.WaitingEmails.Select(e => e.Key).ToList());
    }

    private sealed class MailServer : IEmailSender
    {
        private readonly Lock _lock = new();
        public List<string> Sent { get; } = [];
        public int Calls { get; private set; }
        public int Failures { get; set; }
        public string? HangsFor { get; set; }
        public TimeSpan Takes { get; set; }

        public async Task SendAsync(string address, string subject, string body, CancellationToken cancel = default)
        {
            lock (_lock) Calls++;
            if (Calls <= Failures) throw new SmtpException("The mail server does not answer.", new IOException("Connection refused"));
            if (subject == HangsFor) await Task.Delay(Timeout.InfiniteTimeSpan, cancel);
            await Task.Delay(Takes, cancel);
            lock (_lock) Sent.Add(subject);
        }
    }
}
