using Microsoft.EntityFrameworkCore;
using TaskFlow.Data;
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

public class EfNotificationRepository(TaskFlowDbContext db, TimeProvider time) : INotificationRepository
{
    public Task<bool> ExistsAsync(int userId, string key) =>
        db.Notifications.AnyAsync(n => n.UserId == userId && n.Key == key);

    public async Task<bool> AddAsync(NotificationMessage message)
    {
        var row = new Notification
        {
            UserId = message.UserId,
            Key = message.Key,
            Text = message.Text,
            Link = message.Link,
            CreatedAt = time.GetUtcNow(),
        };
        db.Notifications.Add(row);
        try
        {
            await db.SaveChangesAsync();
            return true;
        }
        catch (DbUpdateException)                          // the unique index: the same news in the same moment
        {
            db.Entry(row).State = EntityState.Detached;
            if (await ExistsAsync(message.UserId, message.Key)) return false;
            throw;                                         // some other problem
        }
    }

    public Task<int> CountUnreadAsync(int userId) =>
        db.Notifications.CountAsync(n => n.UserId == userId && n.ReadAt == null);

    public Task<List<Notification>> LatestAsync(int userId, int count) =>
        db.Notifications.Where(n => n.UserId == userId).OrderByDescending(n => n.Id).Take(count).ToListAsync();

    public Task MarkAllReadAsync(int userId)
    {
        DateTimeOffset now = time.GetUtcNow();
        return db.Notifications.Where(n => n.UserId == userId && n.ReadAt == null)
                               .ExecuteUpdateAsync(set => set.SetProperty(n => n.ReadAt, now));
    }
}
