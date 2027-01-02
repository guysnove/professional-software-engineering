using TaskFlow.Models;

namespace TaskFlow.Notifications;

// A port: what the notifications need to know about stored data, in their own words (book 2, chapter 12).
// They look at the tasks of all users, because the reminders run without a signed-in user.
public interface INotificationQueries
{
    Task<User?> FindUserAsync(int id);
    Task<TaskItem?> FindTaskAsync(int id);
    Task<List<TaskItem>> ReadyAfterAsync(int finishedTaskId);              // waited for this task, and now for nothing
    Task<List<TaskItem>> OpenDueBetweenAsync(DateOnly first, DateOnly last);
}
