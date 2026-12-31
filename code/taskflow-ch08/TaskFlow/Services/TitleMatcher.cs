using TaskFlow.Models;

namespace TaskFlow.Services;

// Finds an open task that looks like a new one.
// Two titles are "the same" when their keys are equal. The key ignores upper and lower case,
// extra spaces, and . ! ? at the end:  "  Buy   MILK !" -> "buy milk"
public static class TitleMatcher
{
    public static string Key(string? title)
    {
        // The order matters. First the marks at the end, then the spaces:
        // in "Buy milk !" a space is left over when the mark is gone.
        string text = (title ?? "").ToLowerInvariant().Trim().TrimEnd('.', '!', '?');
        string[] words = text.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries);
        return string.Join(' ', words);
    }

    // The first open task with the same key, or null if there is none.
    public static TaskItem? FindOpenDuplicate(string? title, IEnumerable<TaskItem> tasks)
    {
        string key = Key(title);
        if (key == "") return null;
        return tasks.FirstOrDefault(t => !t.Done && Key(t.Title) == key);
    }
}
