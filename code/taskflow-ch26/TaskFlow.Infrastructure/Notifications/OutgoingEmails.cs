using System.Threading.Channels;

namespace TaskFlow.Notifications;

// The queue between the requests (they put e-mails in) and the EmailWorker (it takes them out).
// It lives in memory: what is still waiting when the app stops is lost (debt D-9).
public class OutgoingEmails : IOutgoingEmails
{
    private readonly Channel<EmailMessage> _queue =
        Channel.CreateBounded<EmailMessage>(new BoundedChannelOptions(1000) { SingleReader = true });

    public int Waiting => _queue.Reader.Count;
    public bool TryAdd(EmailMessage email) => _queue.Writer.TryWrite(email);
    public IAsyncEnumerable<EmailMessage> TakeAllAsync(CancellationToken cancel) => _queue.Reader.ReadAllAsync(cancel);
}
