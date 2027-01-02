using System.Net.Mail;
using Microsoft.Extensions.Options;
using TaskFlow.Settings;

namespace TaskFlow.Notifications;

// What TaskFlow needs, in its own words.
public interface IEmailSender
{
    Task SendAsync(string address, string subject, string body);
}

// Adapter: makes the class SmtpClient of .NET fit IEmailSender.
// Microsoft advises against SmtpClient for new programs. If we change to another library, only this class changes.
public class SmtpEmailSender(IOptions<EmailOptions> options) : IEmailSender
{
    public async Task SendAsync(string address, string subject, string body)
    {
        EmailOptions o = options.Value;
        using var client = new SmtpClient();
        if (o.PickupFolder is not null)              // for development: each e-mail becomes a file
        {
            client.DeliveryMethod = SmtpDeliveryMethod.SpecifiedPickupDirectory;
            client.PickupDirectoryLocation = Directory.CreateDirectory(o.PickupFolder).FullName;
        }
        else
        {
            client.Host = o.Server!;
            client.Port = o.Port;
            client.EnableSsl = true;
        }
        using var mail = new MailMessage(o.From, address, subject, body);
        await client.SendMailAsync(mail);
    }
}

// Decorator: tries again if sending fails. It works around each IEmailSender.
public class RetryingEmailSender(IEmailSender inner, IOptions<EmailOptions> options,
                                 ILogger<RetryingEmailSender> logger) : IEmailSender
{
    public async Task SendAsync(string address, string subject, string body)
    {
        for (int attempt = 1; ; attempt++)
        {
            try
            {
                await inner.SendAsync(address, subject, body);
                return;
            }
            catch (Exception e) when (e is SmtpException or IOException && attempt < options.Value.Attempts)
            {
                logger.LogWarning("E-mail: attempt {Attempt} failed ({Reason})", attempt, e.Message);
                await Task.Delay(TimeSpan.FromSeconds(options.Value.SecondsBetweenAttempts));
            }
        }
    }
}
