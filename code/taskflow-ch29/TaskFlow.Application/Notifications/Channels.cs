using Microsoft.Extensions.Options;
using TaskFlow.Models;
using TaskFlow.Settings;

namespace TaskFlow.Notifications;

// Strategy: one way to deliver a message. A new way is a new class and one line in Program.cs.
public interface INotificationChannel
{
    string Name { get; }
    bool IsWantedBy(User user);
    Task SendAsync(User user, NotificationMessage message);
}

// Shows the message in TaskFlow itself. Everybody gets it.
public class InAppChannel(INotificationRepository notifications) : INotificationChannel
{
    public string Name => "in TaskFlow";
    public bool IsWantedBy(User user) => true;
    public Task SendAsync(User user, NotificationMessage message) => notifications.AddAsync(message);
}

// Sends an e-mail, but only to users who have chosen it. It does not wait for the mail server:
// it only puts the e-mail into the outbox (book 2, chapters 16 and 28).
public class EmailChannel(IOutgoingEmails outgoing, IOptions<EmailOptions> options, ILogger<EmailChannel> logger) : INotificationChannel
{
    public string Name => "e-mail";
    public bool IsWantedBy(User user) => user.EmailNotifications && options.Value.IsReady;

    public async Task SendAsync(User user, NotificationMessage message)
    {
        var email = new EmailMessage($"{user.Id}:{message.Key}", user.Email, "TaskFlow: " + message.Text,
            $"{message.Text}\n\n{options.Value.SiteUrl}{message.Link}\n\n" +
            $"You can turn these e-mails off at {options.Value.SiteUrl}/notifications");
        if (!await outgoing.AddAsync(email)) logger.LogInformation("The e-mail for {Key} is in the outbox already.", message.Key);
    }
}
