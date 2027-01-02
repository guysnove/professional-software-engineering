using TaskFlow.Models;

namespace TaskFlow.Services;

// A port: how AccountService keeps the accounts (book 2, chapter 12).
public interface IAccountStore
{
    Task<bool> EmailTakenAsync(string email);
    // Looks whether this is the first account (then it becomes the administrator) and saves it, as one unit.
    // false: somebody else took this address in the same moment.
    Task<bool> AddAsync(User user);
    Task<(int Tasks, int Projects)> AdoptOrphansAsync(int userId);
    Task<User?> FindByEmailAsync(string email);
    Task SaveAsync(User user);
    Task<List<UserSummary>> SummariesAsync();
    Task<bool> WantsEmailAsync(int userId);
    Task SetWantsEmailAsync(int userId, bool wants);
}
