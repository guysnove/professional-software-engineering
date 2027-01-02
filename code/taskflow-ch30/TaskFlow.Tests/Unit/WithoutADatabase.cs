using TaskFlow.Services;

namespace TaskFlow.Tests.Unit;

// A stand-in for IUnitOfWork, if nothing has to be saved: it only does the work.
public sealed class WithoutADatabase : IUnitOfWork
{
    public Task<T> RunAsync<T>(Func<Task<T>> work) => work();
}
