using System.Net.Mail;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;
using Microsoft.Extensions.Time.Testing;
using TaskFlow.Data;
using TaskFlow.Models;
using TaskFlow.Notifications;
using TaskFlow.Settings;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 10: each piece alone, with a real SQLite database in memory where one is needed.
public sealed class NotificationStoreTests : IDisposable
{
    private readonly SqliteConnection _connection = new("Data Source=:memory:");
    private readonly TaskFlowDbContext _db;
    private readonly FakeTimeProvider _clock = new(new DateTimeOffset(2026, 11, 18, 9, 0, 0, TimeSpan.Zero));
    private readonly User _ana = new() { Email = "ana@example.com", DisplayName = "Ana", PasswordHash = "x" };

    public NotificationStoreTests()
    {
        _connection.Open();
        _db = new(new DbContextOptionsBuilder<TaskFlowDbContext>().UseSqlite(_connection).Options);
        _db.Database.EnsureCreated();
        _db.Users.Add(_ana);
        _db.SaveChanges();
    }

    public void Dispose()
    {
        _db.Dispose();
        _connection.Dispose();
    }

    private static DateOnly Today => new(2026, 11, 18);
    private TaskItem Task(int daysFromToday) => new() { Id = 7, Title = "Order logo", Notes = "secret price", Priority = "High", UserId = _ana.Id, Due = Today.AddDays(daysFromToday) };

    [Theory, Trait("Req", "FR-NOTE-2")]
    [InlineData(0, "Due today: Order logo")]
    [InlineData(1, "Due tomorrow: Order logo")]
    [InlineData(2, "Due on Friday, November 20: Order logo")]
    public void DueSoon_SaysTheDay(int days, string text) =>
        Assert.Equal(text, NotificationFactory.DueSoon(Task(days), Today).Text);

    [Fact, Trait("Req", "NFR-NOTE-3")]
    public void AMessage_DoesNotContainTheNotes() =>
        Assert.DoesNotContain("secret", NotificationFactory.DueSoon(Task(1), Today).ToString());

    [Fact, Trait("Req", "FR-NOTE-2")]
    public async Task TheSameNews_IsSentOnce()
    {
        var repository = new EfNotificationRepository(_db, _clock);
        var notifier = NotifierWith(repository, new InAppChannel(repository));
        var message = NotificationFactory.DueSoon(Task(1), Today);

        Assert.True(await notifier.NotifyAsync(message));
        Assert.False(await notifier.NotifyAsync(message));
        Assert.Equal(1, await repository.CountUnreadAsync(_ana.Id));
    }

    [Fact, Trait("Req", "FR-NOTE-2")]
    public async Task TheDatabase_RefusesTheSameNewsTwice()
    {
        var repository = new EfNotificationRepository(_db, _clock);
        var message = NotificationFactory.DueSoon(Task(1), Today);
        Assert.True(await repository.AddAsync(message));
        Assert.False(await repository.AddAsync(message));                // nobody asked ExistsAsync before
    }

    [Fact, Trait("Req", "NFR-NOTE-2")]
    public async Task ABrokenChannel_DoesNotStopTheOthers()
    {
        var broken = new FakeChannel { Fails = true };
        var works = new FakeChannel();
        await NotifierWith(new EfNotificationRepository(_db, _clock), broken, works)
            .NotifyAsync(new(_ana.Id, "k", "Hello", "/tasks/1"));
        Assert.Equal(["Hello"], works.Sent);
    }

    [Theory, Trait("Req", "NFR-NOTE-2")]
    [InlineData(0, 1)]
    [InlineData(2, 3)]
    public async Task Email_IsTriedAgain(int failures, int expectedCalls)
    {
        var inner = new FakeSender { Failures = failures };
        await Retrying(inner).SendAsync("ana@example.com", "Hello", "...");
        Assert.Equal(expectedCalls, inner.Calls);
    }

    [Fact, Trait("Req", "NFR-NOTE-2")]
    public async Task Email_GivesUpAfterThreeAttempts()
    {
        var inner = new FakeSender { Failures = 99 };
        await Assert.ThrowsAsync<SmtpException>(() => Retrying(inner).SendAsync("ana@example.com", "Hello", "..."));
        Assert.Equal(3, inner.Calls);
    }

    // Book 2, chapter 16
    [Fact, Trait("Req", "NFR-NOTE-4")]
    public async Task Reminders_StopWhenTheAppStops()
    {
        _db.Tasks.Add(Task(1));
        await _db.SaveChangesAsync();
        var repository = new EfNotificationRepository(_db, _clock);
        var reminders = new DueReminders(new EfNotificationQueries(_db), NotifierWith(repository, new InAppChannel(repository)),
                                         _clock, Options.Create(new TaskFlowOptions()));

        await Assert.ThrowsAsync<OperationCanceledException>(() => reminders.RunAsync(new CancellationToken(canceled: true)));
        Assert.Equal(0, await repository.CountUnreadAsync(_ana.Id));
    }

    private Notifier NotifierWith(INotificationRepository repository, params INotificationChannel[] channels) =>
        new(new EfNotificationQueries(_db), repository, channels, NullLogger<Notifier>.Instance);

    private static RetryingEmailSender Retrying(IEmailSender inner) =>
        new(inner, Options.Create(new EmailOptions { SecondsBetweenAttempts = 0 }), NullLogger<RetryingEmailSender>.Instance);

    private sealed class FakeChannel : INotificationChannel
    {
        public List<string> Sent { get; } = [];
        public bool Fails { get; init; }
        public string Name => "fake";
        public bool IsWantedBy(User user) => true;
        public Task SendAsync(User user, NotificationMessage message)
        {
            if (Fails) throw new InvalidOperationException("The channel is broken.");
            Sent.Add(message.Text);
            return System.Threading.Tasks.Task.CompletedTask;
        }
    }

    private sealed class FakeSender : IEmailSender
    {
        public int Failures { get; init; }
        public int Calls { get; private set; }
        public Task SendAsync(string address, string subject, string body, CancellationToken cancel = default) =>
            ++Calls <= Failures ? throw new SmtpException("The mail server does not answer.") : System.Threading.Tasks.Task.CompletedTask;
    }
}
