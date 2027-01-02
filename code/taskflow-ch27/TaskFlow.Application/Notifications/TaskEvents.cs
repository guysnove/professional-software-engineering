namespace TaskFlow.Notifications;

// Observer: somebody who wants to hear when a task is completed.
public interface ITaskCompletedObserver
{
    Task TaskCompletedAsync(int taskId);
}

// The announcer. It does not know what the observers do.
public class TaskEvents(IEnumerable<ITaskCompletedObserver> observers, ILogger<TaskEvents> logger)
{
    public async Task CompletedAsync(int taskId)
    {
        foreach (var observer in observers)
        {
            try
            {
                await observer.TaskCompletedAsync(taskId);
            }
            catch (Exception e) when (e is not OperationCanceledException)     // the task is done already. Nobody may undo this
            {
                logger.LogError(e, "{Observer} failed after task {TaskId} was completed", observer.GetType().Name, taskId);
            }
        }
    }
}

// The first observer: tells the user which tasks can start now (FR-NOTE-5).
public class ReadyTasksObserver(INotificationQueries queries, Notifier notifier) : ITaskCompletedObserver
{
    public async Task TaskCompletedAsync(int taskId)
    {
        if (await queries.FindTaskAsync(taskId) is not { } finished) return;
        foreach (var task in await queries.ReadyAfterAsync(taskId))
        {
            await notifier.NotifyAsync(NotificationFactory.Ready(task, finished));
        }
    }
}
