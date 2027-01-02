using TaskFlow.Models;

namespace TaskFlow.Services;

public enum AddDependencyResult { Added, NotFound, Refused }

// Book 2, chapter 26: a list to choose from needs a number and a title, and nothing else.
public record TaskChoice(int Id, string Title);

// Book 2, chapter 4: which tasks wait for which. Only the signed-in user's own tasks.
public interface IDependencyRepository
{
    Task<List<TaskItem>> GetBlockersAsync(int taskId);           // what this task waits for
    Task<List<TaskChoice>> GetChoicesAsync(int taskId);          // what it could wait for
    Task<(AddDependencyResult Result, string? Message)> AddAsync(int taskId, int blockerId);
    Task<bool> RemoveAsync(int taskId, int blockerId);
}
