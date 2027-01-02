using TaskFlow.Services;

namespace TaskFlow.Data;

public class EfUnitOfWork(TaskFlowDbContext db) : IUnitOfWork
{
    public async Task<T> RunAsync<T>(Func<Task<T>> work)
    {
        if (db.Database.CurrentTransaction is not null) return await work();      // we are in the middle of a larger one already
        await using var transaction = await db.Database.BeginTransactionAsync();
        T result = await work();
        await transaction.CommitAsync();                                          // not reached after an exception: then nothing has happened
        return result;
    }
}
