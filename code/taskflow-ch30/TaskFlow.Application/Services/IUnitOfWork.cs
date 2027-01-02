namespace TaskFlow.Services;

// Book 2, chapter 28: several changes that belong together. All of them are saved, or none.
public interface IUnitOfWork
{
    Task<T> RunAsync<T>(Func<Task<T>> work);
}
