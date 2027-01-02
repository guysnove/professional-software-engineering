using Microsoft.EntityFrameworkCore;
using TaskFlow.Models;
using TaskFlow.Notifications;

namespace TaskFlow.Data;

// Book 2, chapter 28: puts an e-mail into the same database, in the same transaction, as the change that it talks about.
public class EfOutbox(TaskFlowDbContext db, TimeProvider time) : IOutgoingEmails
{
    public async Task<bool> AddAsync(EmailMessage email)
    {
        if (await db.WaitingEmails.AnyAsync(e => e.Key == email.Key)) return false;
        DateTime now = time.GetUtcNow().UtcDateTime;
        var row = new WaitingEmail { Key = email.Key, Address = email.Address, Subject = email.Subject, Body = email.Body, CreatedAt = now, NextTryAt = now };
        db.WaitingEmails.Add(row);
        try
        {
            await db.SaveChangesAsync();
            return true;
        }
        catch (DbUpdateException)                          // the unique index: somebody was faster by a moment
        {
            db.Entry(row).State = EntityState.Detached;
            if (await db.WaitingEmails.AnyAsync(e => e.Key == email.Key)) return false;
            throw;
        }
    }
}
