namespace TaskFlow.Notifications;

// What TaskFlow needs, in its own words. The token says: stop, nobody needs this any more.
public interface IEmailSender
{
    Task SendAsync(string address, string subject, string body, CancellationToken cancel = default);
}

public record EmailMessage(string Key, string Address, string Subject, string Body);

// Book 2, chapter 16: takes an e-mail and sends it later, so that nobody has to wait for it.
public interface IOutgoingEmails
{
    // false: an e-mail with this key is there already.
    Task<bool> AddAsync(EmailMessage email);
}
