namespace TaskFlow.Notifications;

// Book 2, chapter 29: e-mails that we have tried too often. Without the address and the text: whoever repairs it does not need them.
public record GivenUpEmail(int Id, DateTime CreatedAt, DateTime GivenUpAt, int Attempts, string? Reason);

// What a guard wants to know. Overdue: should have been tried more than 10 minutes ago, so nobody is sending at all.
public record OutboxState(int Waiting, int GivenUpToday, int Overdue);

public interface IGivenUpEmails
{
    Task<List<GivenUpEmail>> ListAsync();
    Task<int> TryAllAgainAsync();                   // gives back how many
    Task<OutboxState> StateAsync(CancellationToken cancel = default);
}
