using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Options;
using TaskFlow.Settings;

namespace TaskFlow.Notifications;

// Sends the waiting e-mails, one after the other, as long as the app runs.
public class EmailWorker(OutgoingEmails outgoing, IEmailSender sender, IOptions<EmailOptions> options,
                         ILogger<EmailWorker> logger) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        int unfinished = 0;
        try
        {
            await foreach (var email in outgoing.TakeAllAsync(stoppingToken))
            {
                unfinished = 1;
                await SendOneAsync(email, stoppingToken);
                unfinished = 0;
            }
        }
        catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
        {
            int lost = outgoing.Waiting + unfinished;
            if (lost > 0) logger.LogWarning("TaskFlow stops. E-mails that are not sent: {Count}", lost);
        }
    }

    private async Task SendOneAsync(EmailMessage email, CancellationToken stoppingToken)
    {
        // Two reasons to stop: the app stops, or this e-mail takes too long.
        using var limit = CancellationTokenSource.CreateLinkedTokenSource(stoppingToken);
        limit.CancelAfter(TimeSpan.FromSeconds(options.Value.SecondsForOneEmail));
        try
        {
            await sender.SendAsync(email.Address, email.Subject, email.Body, limit.Token);
        }
        catch (OperationCanceledException) when (!stoppingToken.IsCancellationRequested)
        {
            logger.LogError("An e-mail took longer than {Seconds} seconds and was given up.", options.Value.SecondsForOneEmail);
        }
        catch (Exception e) when (e is not OperationCanceledException)
        {
            logger.LogError(e, "An e-mail could not be sent and was given up.");      // and the next one gets its turn
        }
    }
}
