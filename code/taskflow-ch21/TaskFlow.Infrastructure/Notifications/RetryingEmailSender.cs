using System.Net.Mail;
using Microsoft.Extensions.Options;
using TaskFlow.Settings;

namespace TaskFlow.Notifications;

// Decorator: tries again if sending fails. It works around each IEmailSender.
public class RetryingEmailSender(IEmailSender inner, IOptions<EmailOptions> options,
                                 ILogger<RetryingEmailSender> logger) : IEmailSender
{
    public async Task SendAsync(string address, string subject, string body, CancellationToken cancel = default)
    {
        for (int attempt = 1; ; attempt++)
        {
            try
            {
                await inner.SendAsync(address, subject, body, cancel);
                return;
            }
            catch (Exception e) when (e is SmtpException or IOException && attempt < options.Value.Attempts)
            {
                logger.LogWarning("E-mail: attempt {Attempt} failed ({Reason})", attempt, e.Message);
                await Task.Delay(TimeSpan.FromSeconds(options.Value.SecondsBetweenAttempts), cancel);
            }
        }
    }
}
