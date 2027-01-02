using Microsoft.Extensions.Time.Testing;
using NSubstitute;
using TaskFlow.Models;
using TaskFlow.Services;

namespace TaskFlow.Tests.Unit;

// Book 2, chapter 8: each rule alone, without a web request and without a database.
public class NewTaskRulesTests
{
    private readonly FakeTimeProvider _clock = new(new DateTimeOffset(2026, 11, 18, 9, 0, 0, TimeSpan.Zero));

    [Theory, Trait("Req", "FR-TASK-3")]
    [InlineData("2026-11-17", false)]
    [InlineData("2026-11-18", true)]
    [InlineData(null, true)]
    public async Task NotInThePast(string? due, bool fine) =>
        Assert.Equal(fine, await new DueNotInPastRule(_clock).CheckAsync(Due(due)) is null);

    [Theory, Trait("Req", "FR-TASK-4")]
    [InlineData("2031-11-18", true)]
    [InlineData("2031-11-19", false)]
    [InlineData(null, true)]
    public async Task WithinFiveYears(string? due, bool fine) =>
        Assert.Equal(fine, await new DueWithinFiveYearsRule(_clock).CheckAsync(Due(due)) is null);

    // Book 2, chapter 17: the rule asks for a project. NSubstitute builds the stand-in for it.
    [Theory]
    [InlineData(true)]
    [InlineData(false)]
    public async Task AChosenProject_MustExist(bool exists)
    {
        var projects = Substitute.For<IProjectRepository>();
        projects.FindAsync(7).Returns(exists ? new Project { Id = 7, Name = "Move" } : null);

        var problem = await new ProjectExistsRule(projects).CheckAsync(new TaskInput { Title = "Test", ProjectId = 7 });

        Assert.Equal(exists ? null : "Please choose a project from the list.", problem?.Message);
    }

    [Fact]
    public async Task WithoutAProject_NobodyAsksTheDatabase()
    {
        var projects = Substitute.For<IProjectRepository>();
        Assert.Null(await new ProjectExistsRule(projects).CheckAsync(new TaskInput { Title = "Test" }));
        await projects.DidNotReceive().FindAsync(Arg.Any<int>());
    }

    [Theory, Trait("Req", "FR-DUP-1")]
    [InlineData("call supplier", false, true)]
    [InlineData("call supplier", true, false)]                          // “Add it anyway”
    [InlineData("call dentist", false, false)]
    public async Task ATitleThatIsOpenAlready_GetsAWarning(string title, bool anyway, bool warned)
    {
        var tasks = Substitute.For<ITaskRepository>();
        tasks.GetAllAsync().Returns([new TaskItem { Id = 1, Title = "Call supplier", Priority = "Low" }]);

        var problem = await new DuplicateTitleRule(tasks).CheckAsync(new TaskInput { Title = title, AllowDuplicate = anyway });

        Assert.Equal(warned, problem is { IsWarning: true });
    }

    // Book 2, chapter 19: found with tools/mutate.cs. An error that becomes a warning can be clicked away.
    [Fact]
    public void OnlyTheDuplicate_IsAWarning()
    {
        INewTaskRule[] rules = [new DueNotInPastRule(_clock), new DueWithinFiveYearsRule(_clock),
                                new ProjectExistsRule(Substitute.For<IProjectRepository>()), new DuplicateTitleRule(Substitute.For<ITaskRepository>())];
        Assert.Equal([false, false, false, true], rules.Select(r => r.IsWarning));
    }

    [Fact, Trait("Req", "FR-DUP-1")]
    public async Task WarningsAreAsked_OnlyWithoutErrors()
    {
        var error = new Complains(isWarning: false);
        var warning = new Complains(isWarning: true);

        var problems = await new NewTaskChecker([warning, error]).ProblemsAsync(new TaskInput(), withWarnings: true);

        Assert.False(Assert.Single(problems).IsWarning);
        Assert.Equal(0, warning.Asked);
    }

    // A rule that exists only in this test. The checker works with it, because it knows only the interface.
    private sealed class Complains(bool isWarning) : INewTaskRule
    {
        public int Asked { get; private set; }
        public bool IsWarning => isWarning;

        public Task<RuleProblem?> CheckAsync(TaskInput input)
        {
            Asked++;
            return Task.FromResult<RuleProblem?>(new RuleProblem("Title", "no", isWarning));
        }
    }

    private static TaskInput Due(string? date) =>
        new() { Title = "Test", Due = date is null ? null : DateOnly.ParseExact(date, "yyyy-MM-dd") };
}
