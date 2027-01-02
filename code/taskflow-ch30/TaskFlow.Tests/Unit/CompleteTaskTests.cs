using Microsoft.Extensions.Logging.Abstractions;
using TaskFlow.Data;
using TaskFlow.Measuring;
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

    public CompleteTaskTests() => _completeTask = new(_tasks, new TaskEvents([_listener], NullLogger<TaskEvents>.Instance), new WithoutADatabase(), new TaskFlowNumbers(new TestMeters()), NullLogger<CompleteTask>.Instance);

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

    // Book 2, chapter 17: the task is done and saved. Somebody who only wanted to hear about it cannot change this.
    [Fact]
    public async Task ABrokenListener_DoesNotStopTheOthers_AndTheTaskIsDone()
    {
        var completeTask = new CompleteTask(_tasks, new TaskEvents([new Broken(), _listener], NullLogger<TaskEvents>.Instance), new WithoutADatabase(), new TaskFlowNumbers(new TestMeters()), NullLogger<CompleteTask>.Instance);
        Assert.True(await completeTask.RunAsync(1));
        Assert.Equal([1], _listener.Heard);
    }

    private sealed class Broken : ITaskCompletedObserver
    {
        public Task TaskCompletedAsync(int taskId) => throw new TimeoutException("The database did not answer.");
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
