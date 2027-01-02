using TaskFlow.Models;
using TaskFlow.Services;

namespace TaskFlow.Tests.Unit;

[Trait("Req", "FR-LIST-1")]
public class TaskListQueryTests
{
    [Theory]
    [InlineData(null, null, "all", "due")]
    [InlineData("open", "priority", "open", "priority")]
    [InlineData("OPEN", "nonsense", "all", "due")]                // today's behavior, written down and not judged
    public void From_KeepsKnownValues(string? show, string? sort, string expectedShow, string expectedSort)
    {
        var query = TaskListQuery.From(show, sort, null, null);
        Assert.Equal((expectedShow, expectedSort), (query.Show, query.Sort));
    }

    [Fact]
    public void ByPriority_FinishedTasksComeLast()
    {
        List<TaskItem> tasks =
        [
            new() { Title = "low", Priority = "Low" },
            new() { Title = "done", Priority = "High", Done = true },
            new() { Title = "high", Priority = "High" },
            new() { Title = "medium", Priority = "Medium" },
        ];

        var titles = TaskListQuery.From("all", "priority", null, null).Apply(tasks).Select(t => t.Title);

        Assert.Equal(["high", "medium", "low", "done"], titles);
    }
}
