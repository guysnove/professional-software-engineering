using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;
using TaskFlow.Models;
using TaskFlow.Services;

namespace TaskFlow.Data;

public class EfAnswerStore(TaskFlowDbContext db, ICurrentUser user, TimeProvider time) : IAnswerStore
{
    private IDbContextTransaction? _transaction;

    public async Task<IAsyncDisposable> BeginAsync() => _transaction = await db.Database.BeginTransactionAsync();

    public Task<SavedAnswer?> FindAsync(string key)
    {
        int userId = user.Id;
        return db.SavedAnswers.AsNoTracking().FirstOrDefaultAsync(a => a.UserId == userId && a.Key == key);
    }

    public async Task KeepAsync(SavedAnswer answer)
    {
        answer.UserId = user.Id;
        answer.CreatedAt = time.GetUtcNow();
        db.SavedAnswers.Add(answer);
        await db.SaveChangesAsync();
        await _transaction!.CommitAsync();
    }
}
