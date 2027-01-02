using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Options;
using TaskFlow.Settings;

namespace TaskFlow.Notifications;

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
                int sent = await scope.ServiceProvider.GetRequiredService<DueReminders>().RunAsync(stoppingToken);
                logger.LogInformation("Reminders sent: {Count}", sent);
            }
            catch (Exception e) when (e is not OperationCanceledException)
            {
                logger.LogError(e, "The reminders failed. The next run tries again.");
            }
        }
        while (await timer.WaitForNextTickAsync(stoppingToken));
    }
}
