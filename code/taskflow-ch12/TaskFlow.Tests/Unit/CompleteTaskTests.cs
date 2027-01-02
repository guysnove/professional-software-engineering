using Microsoft.Extensions.Logging.Abstractions;
using TaskFlow.Data;
using TaskFlow.Notifications;
using TaskFlow.UseCases;

namespace TaskFlow.Tests.Unit;

// Book 2, chapter 12: a use case without a web server and without a database.
[Trait("Req", "FR-NOTE-5")]
public class CompleteTaskTests
{
    private readonly InMemoryTaskRepository _tasks = new(TimeProvider.System);
    private readonly Listener _listener = new();
    private readonly CompleteTask _completeTask;

    public CompleteTaskTests() => _completeTask = new(_tasks, new TaskEvents([_listener]), NullLogger<CompleteTask>.Instance);

    [Fact]
    public async Task ATask_IsMarkedDone_AndAnnouncedOnce()
    {
        Assert.True(await _completeTask.RunAsync(1));
        Assert.True((await _tasks.FindAsync(1))!.Done);
        Assert.Equal([1], _listener.Heard);
    }

    [Fact]
    public async Task AnUnknownTask_IsNotAnnounced()
    {
        Assert.False(await _completeTask.RunAsync(999));
        Assert.Empty(_listener.Heard);
    }

    private sealed class Listener : ITaskCompletedObserver
    {
        public List<int> Heard { get; } = [];
        public Task TaskCompletedAsync(int taskId)
        {
            Heard.Add(taskId);
            return Task.CompletedTask;
        }
    }
}
