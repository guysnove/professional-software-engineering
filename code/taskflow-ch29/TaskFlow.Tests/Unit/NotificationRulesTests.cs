using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;
using Microsoft.Extensions.Time.Testing;
using NSubstitute;
using TaskFlow.Models;
using TaskFlow.Notifications;
using TaskFlow.Settings;

namespace TaskFlow.Tests.Unit;

// Book 2, chapter 17: who gets which news? Everything around the rules is played by stand-ins.
public class NotificationRulesTests
{
    private readonly INotificationQueries _queries = Substitute.For<INotificationQueries>();       // gives answers
    private readonly SpyChannel _channel = new();                                                  // remembers what it gets

    public NotificationRulesTests() => _queries.FindUserAsync(1).Returns(Ana());

    [Fact, Trait("Req", "FR-NOTE-5")]
    public async Task EachTaskThatCanStartNow_GetsOneMessage()
    {
        _queries.FindTaskAsync(5).Returns(TaskOfAna(5, "Order logo"));
        _queries.ReadyAfterAsync(5).Returns([TaskOfAna(6, "Write text"), TaskOfAna(7, "Print flyers")]);

        await new ReadyTasksObserver(_queries, Notifier()).TaskCompletedAsync(5);

        Assert.Equal(["Ready to start: Write text (“Order logo” is done)", "Ready to start: Print flyers (“Order logo” is done)"], _channel.Texts);
    }

    [Fact, Trait("Req", "FR-NOTE-2")]
    public async Task TheReminders_AskForTodayAndTheNextTwoDays()
    {
        var clock = new FakeTimeProvider(new DateTimeOffset(2026, 11, 18, 9, 0, 0, TimeSpan.Zero));
        DateOnly today = new(2026, 11, 18), last = new(2026, 11, 20);
        _queries.OpenDueBetweenAsync(today, last).Returns([TaskOfAna(5, "Order logo", last)]);

        int sent = await new DueReminders(_queries, Notifier(), clock, Options.Create(new TaskFlowOptions { DueSoonDays = 2 })).RunAsync();

        Assert.Equal(1, sent);
        Assert.Equal(["Due on Friday, November 20: Order logo"], _channel.Texts);
    }

    [Theory, Trait("Req", "FR-NOTE-4")]
    [InlineData(true, "mail", true)]
    [InlineData(false, "mail", false)]                            // Ana does not want any
    [InlineData(true, null, false)]                               // no mail server has been set up
    public void AnEmail_OnlyForThoseWhoWantIt_AndOnlyIfWeCan(bool wanted, string? folder, bool expected)
    {
        var channel = EmailChannel(Substitute.For<IOutgoingEmails>(), folder);
        Assert.Equal(expected, channel.IsWantedBy(new User { EmailNotifications = wanted }));
    }

    [Fact, Trait("Req", "NFR-NOTE-3")]
    public async Task AnEmail_ContainsTheTextAndTheLink()
    {
        var outgoing = Substitute.For<IOutgoingEmails>();
        await EmailChannel(outgoing, "mail").SendAsync(Ana(), new(1, "k", "Due today: Order logo", "/tasks/5"));
        await outgoing.Received(1).AddAsync(Arg.Is<EmailMessage>(m =>
            m.Address == "ana@example.com" && m.Subject == "TaskFlow: Due today: Order logo" && m.Body.Contains("https://tasks.example.com/tasks/5")));
    }

    private static EmailChannel EmailChannel(IOutgoingEmails outgoing, string? folder) => new(outgoing,
        Options.Create(new EmailOptions { PickupFolder = folder, SiteUrl = "https://tasks.example.com" }), NullLogger<EmailChannel>.Instance);

    private Notifier Notifier() => new(_queries, Substitute.For<INotificationRepository>(), [_channel], new WithoutADatabase(), NullLogger<Notifier>.Instance);
    private static User Ana() => new() { Id = 1, Email = "ana@example.com", EmailNotifications = true };
    private static TaskItem TaskOfAna(int id, string title, DateOnly? due = null) => new() { Id = id, Title = title, Priority = "Low", UserId = 1, Due = due };

    private sealed class SpyChannel : INotificationChannel
    {
        public List<string> Texts { get; } = [];
        public string Name => "spy";
        public bool IsWantedBy(User user) => true;
        public Task SendAsync(User user, NotificationMessage message)
        {
            Texts.Add(message.Text);
            return Task.CompletedTask;
        }
    }
}
