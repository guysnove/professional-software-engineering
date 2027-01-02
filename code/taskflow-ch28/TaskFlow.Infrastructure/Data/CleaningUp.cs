using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

namespace TaskFlow.Data;

// Book 2, chapter 28: throws away what nobody needs any more (D-7). Once at the start, and then each day.
public class CleaningUp(IServiceScopeFactory scopes, TimeProvider time, ILogger<CleaningUp> logger) : BackgroundService
{
    public const int DaysForAnswers = 1, DaysForEmails = 30;

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromDays(1), time);
        do
        {
            try
            {
                using var scope = scopes.CreateScope();
                int count = await RunAsync(scope.ServiceProvider.GetRequiredService<TaskFlowDbContext>(), time.GetUtcNow(), stoppingToken);
                logger.LogInformation("Cleaned up: {Count} rows", count);
            }
            catch (Exception e) when (e is not OperationCanceledException)
            {
                logger.LogError(e, "Cleaning up failed. Tomorrow is another day.");
            }
        }
        while (await timer.WaitForNextTickAsync(stoppingToken));
    }

    public static async Task<int> RunAsync(TaskFlowDbContext db, DateTimeOffset now, CancellationToken cancel = default)
    {
        DateTimeOffset answers = now.AddDays(-DaysForAnswers);
        DateTime emails = now.AddDays(-DaysForEmails).UtcDateTime;
        return await db.Database.ExecuteSqlAsync($"DELETE FROM SavedAnswers WHERE CreatedAt < {answers}", cancel)
             + await db.WaitingEmails.Where(e => e.SentAt < emails || e.GivenUpAt < emails).ExecuteDeleteAsync(cancel);
    }
}
