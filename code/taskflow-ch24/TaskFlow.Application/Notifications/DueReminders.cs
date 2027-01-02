using Microsoft.Extensions.Options;
using TaskFlow.Common;
using TaskFlow.Settings;

namespace TaskFlow.Notifications;

// Finds the open tasks of all users that are due soon, and sends the news (FR-NOTE-2).
public class DueReminders(INotificationQueries queries, Notifier notifier, TimeProvider time, IOptions<TaskFlowOptions> options)
{
    // Gives back how many were really sent. A second run sends nothing, because the keys are known.
    public async Task<int> RunAsync(CancellationToken cancel = default)
    {
        cancel.ThrowIfCancellationRequested();
        DateOnly today = time.Today();
        int sent = 0;
        foreach (var task in await queries.OpenDueBetweenAsync(today, today.AddDays(options.Value.DueSoonDays)))
        {
            cancel.ThrowIfCancellationRequested();            // between two reminders, and not in the middle of one
            if (await notifier.NotifyAsync(NotificationFactory.DueSoon(task, today))) sent++;
        }
        return sent;
    }
}
