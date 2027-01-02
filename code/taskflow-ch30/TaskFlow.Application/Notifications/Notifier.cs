using TaskFlow.Services;

namespace TaskFlow.Notifications;

// Hands a message to each channel that the user wants. It does not know which channels exist.
public class Notifier(INotificationQueries queries, INotificationRepository notifications,
                      IEnumerable<INotificationChannel> channels, IUnitOfWork together, ILogger<Notifier> logger)
{
    // false: this user has had this news already.
    // Together: the message in TaskFlow and the e-mail in the outbox. Otherwise TaskFlow could stop in between (book 2, chapter 28).
    public Task<bool> NotifyAsync(NotificationMessage message) => together.RunAsync(() => DeliverAsync(message));

    private async Task<bool> DeliverAsync(NotificationMessage message)
    {
        if (await notifications.ExistsAsync(message.UserId, message.Key)) return false;

        var user = await queries.FindUserAsync(message.UserId);
        if (user is null) return false;

        foreach (var channel in channels.Where(c => c.IsWantedBy(user)))
        {
            try
            {
                await channel.SendAsync(user, message);
            }
            catch (Exception e)                      // one broken channel must not stop the others
            {
                logger.LogError(e, "Channel {Channel} could not deliver {Key}", channel.Name, message.Key);
            }
        }
        return true;
    }
}
