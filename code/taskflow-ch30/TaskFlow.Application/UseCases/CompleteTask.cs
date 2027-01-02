using TaskFlow.Measuring;
using TaskFlow.Notifications;
using TaskFlow.Services;

namespace TaskFlow.UseCases;

// A use case: one thing that TaskFlow does for somebody. The form and the API both call it.
public class CompleteTask(ITaskRepository tasks, TaskEvents events, IUnitOfWork together, TaskFlowNumbers numbers, ILogger<CompleteTask> logger)
{
    // false: there is no such task of yours.
    // The task is done, AND everybody has heard of it. Or neither (book 2, chapter 28).
    public async Task<bool> RunAsync(int taskId)
    {
        bool done = await together.RunAsync(() => DoAsync(taskId));
        if (done) numbers.TaskCompleted();                // only now: before, everything could still be taken back
        return done;
    }

    private async Task<bool> DoAsync(int taskId)
    {
        if (!await tasks.MarkDoneAsync(taskId)) return false;
        logger.LogInformation("Task {TaskId} marked done", taskId);
        await events.CompletedAsync(taskId);
        return true;
    }
}
