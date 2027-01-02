using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using TaskFlow.Data;
using TaskFlow.Services;
using TaskFlow.Settings;

namespace TaskFlow.Notifications;

// Finds the open tasks of all users that are due soon, and sends the news (FR-NOTE-2).
public class DueReminders(TaskFlowDbContext db, Notifier notifier, TimeProvider time, IOptions<TaskFlowOptions> options)
{
    // Gives back how many were really sent. A second run sends nothing, because the keys are known.
    public async Task<int> RunAsync()
    {
        DateOnly today = time.Today(), last = today.AddDays(options.Value.DueSoonDays);
        var tasks = await db.Tasks.Where(t => !t.Done && t.UserId != null && t.Due >= today && t.Due <= last).ToListAsync();
        int sent = 0;
        foreach (var task in tasks)
        {
            if (await notifier.NotifyAsync(NotificationFactory.DueSoon(task, today))) sent++;
        }
        return sent;
    }
}

// Runs the reminders again and again, as long as the app runs. 0 minutes turns it off.
public class DueReminderService(IServiceScopeFactory scopes, TimeProvider time, IOptions<TaskFlowOptions> options,
                                ILogger<DueReminderService> logger) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        int minutes = options.Value.MinutesBetweenReminders;
        if (minutes == 0) return;

        using var timer = new PeriodicTimer(TimeSpan.FromMinutes(minutes), time);
        do
        {
            try
            {
                using var scope = scopes.CreateScope();       // a fresh database context for each run
                int sent = await scope.ServiceProvider.GetRequiredService<DueReminders>().RunAsync();
                logger.LogInformation("Reminders sent: {Count}", sent);
            }
            catch (Exception e)
            {
                logger.LogError(e, "The reminders failed. The next run tries again.");
            }
        }
        while (await timer.WaitForNextTickAsync(stoppingToken));
    }
}
