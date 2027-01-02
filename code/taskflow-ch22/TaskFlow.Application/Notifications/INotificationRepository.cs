using TaskFlow.Models;

namespace TaskFlow.Notifications;

// Five questions that TaskFlow really asks about notifications.
public interface INotificationRepository
{
    Task<bool> ExistsAsync(int userId, string key);
    Task<bool> AddAsync(NotificationMessage message);      // false: this news is stored already
    Task<int> CountUnreadAsync(int userId);
    Task<List<Notification>> LatestAsync(int userId, int count);
    Task MarkAllReadAsync(int userId);
}
