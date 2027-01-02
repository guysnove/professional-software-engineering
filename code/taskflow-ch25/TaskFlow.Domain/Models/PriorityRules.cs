namespace TaskFlow.Models;

// What the list shows, and why it is higher than what the user has chosen.
public sealed record EffectivePriority(string Level, string? RaisedBecause = null);

// Book 2, chapter 19, written test-first (FR-PRIO-1). The chosen priority is never changed in the database.
//   overdue                      High
//   due today or tomorrow        one level higher
//   finished, or without a date  as chosen
public static class PriorityRules
{
    private static readonly string[] Levels = ["Low", "Medium", "High"];

    public static EffectivePriority For(TaskItem task, DateOnly today)
    {
        if (task.IsOverdue(today)) return Raise(task, to: "High", "overdue");
        if (task.IsDueSoon(today, days: 1)) return Raise(task, to: OneHigher(task.Priority), task.Due == today ? "due today" : "due tomorrow");
        return new(task.Priority);
    }

    private static EffectivePriority Raise(TaskItem task, string to, string because) =>
        to == task.Priority ? new(to) : new(to, because);

    private static string OneHigher(string level) => Levels[Math.Min(Array.IndexOf(Levels, level) + 1, Levels.Length - 1)];
}
