using TaskFlow.Models;

namespace TaskFlow.Services;

// Book 2, chapter 3: searches the titles of tasks.
// A task matches when every word of the search is a whole word of its title, in any order:
// "bug login" finds "Fix login bug", and "log" finds nothing.
public static class TaskSearch
{
    private static readonly char[] Separators = [' ', '\t', ',', '.', '!', '?', ':', ';', '-', '(', ')', '"'];

    // The words of a text, each one once. The set itself ignores upper and lower case.
    public static HashSet<string> Words(string? text) =>
        new((text ?? "").Split(Separators, StringSplitOptions.RemoveEmptyEntries), StringComparer.OrdinalIgnoreCase);

    public static List<TaskItem> Filter(List<TaskItem> tasks, string? search)
    {
        var wanted = Words(search);
        if (wanted.Count == 0) return tasks;                     // no search: every task
        return tasks.Where(t => wanted.IsSubsetOf(Words(t.Title))).ToList();
    }
}
