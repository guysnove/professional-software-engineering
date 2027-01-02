namespace TaskFlow.Notifications;

// What TaskFlow needs, in its own words.
public interface IEmailSender
{
    Task SendAsync(string address, string subject, string body);
}
