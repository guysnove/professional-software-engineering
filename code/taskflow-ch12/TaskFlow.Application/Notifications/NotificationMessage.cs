using System.Globalization;
using TaskFlow.Models;

namespace TaskFlow.Notifications;

// What is sent. Each channel gets the same message.
public record NotificationMessage(int UserId, string Key, string Text, string Link);

// The one place where messages are built: the words, the link and the key.
// A message contains the title and a link, and nothing else from the task (NFR-NOTE-3).
public static class NotificationFactory
{
    public static NotificationMessage DueSoon(TaskItem task, DateOnly today)
    {
        DateOnly due = task.Due!.Value;
        string day = (due.DayNumber - today.DayNumber) switch
        {
            0 => "today",
            1 => "tomorrow",
            _ => "on " + due.ToString("dddd, MMMM d", CultureInfo.InvariantCulture),
        };
        return new(task.UserId!.Value, $"due:{task.Id}:{due:yyyy-MM-dd}", $"Due {day}: {task.Title}", $"/tasks/{task.Id}");
    }

    public static NotificationMessage Ready(TaskItem task, TaskItem finished) =>
        new(task.UserId!.Value, $"ready:{task.Id}:{finished.Id}",
            $"Ready to start: {task.Title} (“{finished.Title}” is done)", $"/tasks/{task.Id}");
}
