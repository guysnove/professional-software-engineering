using System.Net;
using System.Net.Mail;
using Microsoft.Extensions.Options;
using TaskFlow.Settings;

namespace TaskFlow.Notifications;

// Adapter: makes the class SmtpClient of .NET fit IEmailSender.
// Microsoft advises against SmtpClient for new programs. If we change to another library, only this class changes.
public class SmtpEmailSender(IOptions<EmailOptions> options) : IEmailSender
{
    public async Task SendAsync(string address, string subject, string body, CancellationToken cancel = default)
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
            if (o.UserName is not null) client.Credentials = new NetworkCredential(o.UserName, o.Password);
        }
        using var mail = new MailMessage(o.From, address, subject, body);
        await client.SendMailAsync(mail, cancel);
    }
}
