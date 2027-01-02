using TaskFlow.Notifications;
using TaskFlow.Services;

namespace TaskFlow.UseCases;

// A use case: one thing that TaskFlow does for somebody. The form and the API both call it.
public class CompleteTask(ITaskRepository tasks, TaskEvents events, ILogger<CompleteTask> logger)
{
    // false: there is no such task of yours.
    public async Task<bool> RunAsync(int taskId)
    {
        if (!await tasks.MarkDoneAsync(taskId)) return false;
        logger.LogInformation("Task {TaskId} marked done", taskId);
        await events.CompletedAsync(taskId);
        return true;
    }
}
