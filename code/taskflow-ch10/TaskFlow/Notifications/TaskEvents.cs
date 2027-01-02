using Microsoft.EntityFrameworkCore;
using TaskFlow.Data;

namespace TaskFlow.Notifications;

// Observer: somebody who wants to hear when a task is completed.
public interface ITaskCompletedObserver
{
    Task TaskCompletedAsync(int taskId);
}

// The announcer. It does not know what the observers do.
public class TaskEvents(IEnumerable<ITaskCompletedObserver> observers)
{
    public async Task CompletedAsync(int taskId)
    {
        foreach (var observer in observers)
        {
            await observer.TaskCompletedAsync(taskId);
        }
    }
}

// The first observer: tells the user which tasks can start now (FR-NOTE-5).
public class ReadyTasksObserver(TaskFlowDbContext db, Notifier notifier) : ITaskCompletedObserver
{
    public async Task TaskCompletedAsync(int taskId)
    {
        var finished = await db.Tasks.FindAsync(taskId);
        if (finished is null) return;

        // Open tasks that waited for this one, and now wait for nothing.
        var ready = await db.Tasks
            .Where(t => !t.Done
                        && db.Dependencies.Any(d => d.TaskId == t.Id && d.BlockedById == taskId)
                        && !db.Dependencies.Any(d => d.TaskId == t.Id && !d.BlockedBy!.Done))
            .ToListAsync();

        foreach (var task in ready)
        {
            await notifier.NotifyAsync(NotificationFactory.Ready(task, finished));
        }
    }
}
