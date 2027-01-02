using System.Collections.Concurrent;
using System.Diagnostics;
using System.Net.Mail;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using TaskFlow.Notifications;
using TaskFlow.Settings;

namespace TaskFlow.Tests.Unit;

// Book 2, chapter 16: the worker alone, with a mail server that does what its addresses say.
public class EmailWorkerTests
{
    private readonly OutgoingEmails _queue = new();
    private readonly MailServer _server = new();
    private readonly LogBook _log = new();

    [Fact, Trait("Req", "NFR-NOTE-4")]
    public async Task OneThatHangs_IsGivenUp_AndTheNextOneIsSent()
    {
        using var worker = WorkerWith(secondsForOne: 0.3);
        Add("hangs", "ana");
        await worker.StartAsync(default);
        await Eventually.GetAsync(() => _server.Sent.Contains("ana@example.com") ? "sent" : null);
        Assert.Contains(Logged(), m => m.Contains("took longer than 0.3 seconds"));
        await worker.StopAsync(default);
    }

    [Fact, Trait("Req", "NFR-NOTE-4")]
    public async Task OneThatIsRefused_DoesNotStopTheWorker()
    {
        using var worker = WorkerWith(secondsForOne: 5);
        Add("refused", "ana");
        await worker.StartAsync(default);
        await Eventually.GetAsync(() => _server.Sent.Contains("ana@example.com") ? "sent" : null);
        await worker.StopAsync(default);
    }

    [Fact, Trait("Req", "NFR-NOTE-4")]
    public async Task Stopping_IsQuick_AndSaysWhatIsLost()
    {
        using var worker = WorkerWith(secondsForOne: 300);            // so only stopping can end the first one
        Add("hangs", "ana", "ben");
        await worker.StartAsync(default);
        await Eventually.GetAsync(() => _server.Started ? "started" : null);

        var clock = Stopwatch.StartNew();
        await worker.StopAsync(default).WaitAsync(TimeSpan.FromSeconds(10));
        Assert.True(clock.Elapsed < TimeSpan.FromSeconds(2), $"Stopping took {clock.Elapsed.TotalSeconds:0.0} seconds.");
        Assert.Contains("TaskFlow stops. E-mails that are not sent: 3", Logged());
        Assert.Empty(_server.Sent);
    }

    [Fact]
    public void AFullQueue_SaysNo()
    {
        for (int i = 0; i < 1000; i++) Assert.True(_queue.TryAdd(new("ana@example.com", "Hello", "...")));
        Assert.False(_queue.TryAdd(new("ana@example.com", "one too many", "...")));
    }

    private ConcurrentQueue<string> Logged() => _log.Lines;

    private void Add(params string[] names)
    {
        foreach (string name in names) _queue.TryAdd(new(name + "@example.com", "Hello", "..."));
    }

    private EmailWorker WorkerWith(double secondsForOne) =>
        new(_queue, _server, Options.Create(new EmailOptions { SecondsForOneEmail = secondsForOne }), _log);

    private sealed class LogBook : ILogger<EmailWorker>
    {
        public ConcurrentQueue<string> Lines { get; } = new();
        public IDisposable? BeginScope<TState>(TState state) where TState : notnull => null;
        public bool IsEnabled(LogLevel logLevel) => true;
        public void Log<TState>(LogLevel logLevel, EventId eventId, TState state, Exception? exception, Func<TState, Exception?, string> formatter) =>
            Lines.Enqueue(formatter(state, exception));
    }

    private sealed class MailServer : IEmailSender
    {
        public ConcurrentQueue<string> Sent { get; } = new();
        public bool Started { get; private set; }

        public async Task SendAsync(string address, string subject, string body, CancellationToken cancel = default)
        {
            Started = true;
            if (address.StartsWith("refused", StringComparison.Ordinal)) throw new SmtpException("This address does not exist.");
            if (address.StartsWith("hangs", StringComparison.Ordinal)) await Task.Delay(Timeout.InfiniteTimeSpan, cancel);
            Sent.Enqueue(address);
        }
    }
}
