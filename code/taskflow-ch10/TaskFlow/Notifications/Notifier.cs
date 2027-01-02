using TaskFlow.Data;

namespace TaskFlow.Notifications;

// Hands a message to each channel that the user wants. It does not know which channels exist.
public class Notifier(TaskFlowDbContext db, INotificationRepository notifications,
                      IEnumerable<INotificationChannel> channels, ILogger<Notifier> logger)
{
    // false: this user has had this news already.
    public async Task<bool> NotifyAsync(NotificationMessage message)
    {
        if (await notifications.ExistsAsync(message.UserId, message.Key)) return false;

        var user = await db.Users.FindAsync(message.UserId);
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
