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

    private static readonly DateOnly Today = new(2026, 11, 23);

    // Book 2, chapter 19
    [Fact, Trait("Req", "FR-PRIO-1")]
    public void ByPriority_TheRaisedLevelCounts()
    {
        List<TaskItem> tasks =
        [
            new() { Title = "medium", Priority = "Medium" },
            new() { Title = "low, due today", Priority = "Low", Due = Today },
            new() { Title = "low, overdue", Priority = "Low", Due = Today.AddDays(-1) },
            new() { Title = "high", Priority = "High" },
        ];

        var titles = TaskListQuery.From("all", "priority", null, null).Apply(tasks, Today).Select(t => t.Title);

        Assert.Equal(["low, overdue", "high", "medium", "low, due today"], titles);
    }

    // Book 2, chapter 19: found with tools/mutate.cs. The filter could be broken, and no small test noticed it.
    [Theory]
    [InlineData(7, new[] { "in 7" })]
    [InlineData(null, new[] { "in 7", "in 8", "in none" })]
    public void AProject_ShowsOnlyItsTasks(int? project, string[] expected)
    {
        List<TaskItem> tasks = [new() { Title = "in 7", ProjectId = 7 }, new() { Title = "in 8", ProjectId = 8 }, new() { Title = "in none" }];
        Assert.Equal(expected, TaskListQuery.From("all", "due", project, null).Apply(tasks, Today).Select(t => t.Title));
    }

    // Book 2, chapter 21. The second line is a question from the review: is a task that is due today overdue?
    [Theory, Trait("Req", "FR-LIST-2")]
    [InlineData(-1, false, true)]
    [InlineData(0, false, false)]
    [InlineData(-1, true, false)]
    public void Overdue_ShowsOnlyWhatIsLate(int dueIn, bool done, bool shown)
    {
        List<TaskItem> tasks = [new() { Title = "Pay rent", Due = Today.AddDays(dueIn), Done = done }, new() { Title = "No date" }];
        Assert.Equal(shown ? 1 : 0, TaskListQuery.From("overdue", null, null, null).Apply(tasks, Today).Count);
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

        var titles = TaskListQuery.From("all", "priority", null, null).Apply(tasks, Today).Select(t => t.Title);

        Assert.Equal(["high", "medium", "low", "done"], titles);
    }
}
