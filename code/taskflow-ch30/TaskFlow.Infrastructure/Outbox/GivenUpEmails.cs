using Microsoft.EntityFrameworkCore;
using TaskFlow.Data;
using TaskFlow.Notifications;

namespace TaskFlow.Outbox;

public class GivenUpEmails(TaskFlowDbContext db, TimeProvider time, ILogger<GivenUpEmails> logger) : IGivenUpEmails
{
    private DateTime Now => time.GetUtcNow().UtcDateTime;

    public Task<List<GivenUpEmail>> ListAsync() =>
        db.WaitingEmails.Where(e => e.GivenUpAt != null).OrderByDescending(e => e.GivenUpAt).Take(100)
            .Select(e => new GivenUpEmail(e.Id, e.CreatedAt, e.GivenUpAt!.Value, e.Attempts, e.LastError)).ToListAsync();

    public async Task<int> TryAllAgainAsync()
    {
        DateTime now = Now;
        int count = await db.WaitingEmails.Where(e => e.GivenUpAt != null)
            .ExecuteUpdateAsync(set => set.SetProperty(e => e.GivenUpAt, (DateTime?)null).SetProperty(e => e.Attempts, 0).SetProperty(e => e.NextTryAt, now));
        logger.LogInformation("{Count} given-up e-mails go back into the outbox", count);
        return count;
    }

    public async Task<OutboxState> StateAsync(CancellationToken cancel = default)
    {
        DateTime yesterday = Now.AddDays(-1), tenMinutesAgo = Now.AddMinutes(-10);
        var open = db.WaitingEmails.Where(e => e.SentAt == null && e.GivenUpAt == null);
        return new OutboxState(
            await open.CountAsync(cancel),
            await db.WaitingEmails.CountAsync(e => e.GivenUpAt > yesterday, cancel),
            await open.CountAsync(e => e.NextTryAt < tenMinutesAgo, cancel));
    }
}
