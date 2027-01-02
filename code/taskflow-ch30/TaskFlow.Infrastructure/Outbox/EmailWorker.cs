using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Options;
using TaskFlow.Settings;

namespace TaskFlow.Outbox;

// Looks into the outbox again and again, as long as TaskFlow runs.
public class EmailWorker(IServiceScopeFactory scopes, IOptions<EmailOptions> options, ILogger<EmailWorker> logger) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        // The real clock, on purpose: a test that turns the clock by two weeks would otherwise make it look a million times.
        using var timer = new PeriodicTimer(TimeSpan.FromSeconds(options.Value.SecondsBetweenLooks));
        try
        {
            do
            {
                try
                {
                    using var scope = scopes.CreateScope();
                    await scope.ServiceProvider.GetRequiredService<OutboxSender>().SendDueAsync(stoppingToken);
                }
                catch (Exception e) when (e is not OperationCanceledException)
                {
                    logger.LogError(e, "Looking into the outbox failed. The next look tries again.");
                }
            }
            while (await timer.WaitForNextTickAsync(stoppingToken));
        }
        catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested) { }       // what is waiting, waits in the database
    }
}
