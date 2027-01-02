using TaskFlow.Common;
using TaskFlow.Models;

namespace TaskFlow.Services;

// Book 2, chapter 8: the rules for a new task, one class for each rule.
// Field: the form field that the message belongs to. A warning can be overruled by the user, an error cannot.
public sealed record RuleProblem(string Field, string Message, bool IsWarning = false);

public interface INewTaskRule
{
    bool IsWarning { get; }
    Task<RuleProblem?> CheckAsync(TaskInput input);          // null: nothing to complain about
}

// FR-TASK-3
public sealed class DueNotInPastRule(TimeProvider time) : INewTaskRule
{
    public bool IsWarning => false;

    public Task<RuleProblem?> CheckAsync(TaskInput input) => Task.FromResult(
        input.Due < time.Today() ? new RuleProblem(nameof(input.Due), "A new task can't be due in the past.") : null);
}

// FR-TASK-4: 2062 is almost certainly a typing mistake for 2026.
public sealed class DueWithinFiveYearsRule(TimeProvider time) : INewTaskRule
{
    public bool IsWarning => false;

    public Task<RuleProblem?> CheckAsync(TaskInput input) => Task.FromResult(
        input.Due > time.Today().AddYears(5)
            ? new RuleProblem(nameof(input.Due), "The date is more than five years away. Please check the year.")
            : null);
}

public sealed class ProjectExistsRule(IProjectRepository projects) : INewTaskRule
{
    public bool IsWarning => false;

    public async Task<RuleProblem?> CheckAsync(TaskInput input) =>
        input.ProjectId is int id && await projects.FindAsync(id) is null
            ? new RuleProblem(nameof(input.ProjectId), "Please choose a project from the list.")
            : null;
}

// FR-DUP-1
public sealed class DuplicateTitleRule(ITaskRepository tasks) : INewTaskRule
{
    public bool IsWarning => true;

    public async Task<RuleProblem?> CheckAsync(TaskInput input)
    {
        if (input.AllowDuplicate) return null;
        var twin = TitleMatcher.FindOpenDuplicate(input.Title, await tasks.GetAllAsync());
        return twin is null ? null : new RuleProblem(nameof(input.Title),
            $"You already have an open task called \"{twin.Title}\". Tick \"Add it anyway\" to add another one.", IsWarning: true);
    }
}

// Asks all rules. Warnings are asked only when there is no error. It knows no rule by name.
public sealed class NewTaskChecker(IEnumerable<INewTaskRule> rules)
{
    public async Task<List<RuleProblem>> ProblemsAsync(TaskInput input, bool withWarnings)
    {
        var problems = await AskAsync(rules.Where(r => !r.IsWarning), input);
        if (problems.Count == 0 && withWarnings) problems = await AskAsync(rules.Where(r => r.IsWarning), input);
        return problems;
    }

    private static async Task<List<RuleProblem>> AskAsync(IEnumerable<INewTaskRule> some, TaskInput input)
    {
        var problems = new List<RuleProblem>();
        foreach (var rule in some)
        {
            if (await rule.CheckAsync(input) is { } problem) problems.Add(problem);
        }
        return problems;
    }
}
