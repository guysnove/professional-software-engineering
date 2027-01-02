using TaskFlow.Models;
using TaskFlow.Services;

namespace TaskFlow.Tests.Unit;

// A fake (book 2, chapter 17): it really keeps accounts, but only in a list. It ignores capitals, as the real database does.
public class FakeAccountStore : IAccountStore
{
    public List<User> Users { get; } = [];
    public int Saves { get; private set; }
    public int AdoptedBy { get; private set; }

    public Task<bool> EmailTakenAsync(string email) => Task.FromResult(Find(email) is not null);
    public Task<bool> AnyAsync() => Task.FromResult(Users.Count > 0);
    public Task<User?> FindByEmailAsync(string email) => Task.FromResult(Find(email));

    public virtual Task<bool> AddAsync(User user)
    {
        user.Id = Users.Count + 1;
        Users.Add(user);
        return Task.FromResult(true);
    }

    public Task SaveAsync(User user)
    {
        Saves++;
        return Task.CompletedTask;
    }

    public Task<(int Tasks, int Projects)> AdoptOrphansAsync(int userId)
    {
        AdoptedBy = userId;
        return Task.FromResult((0, 0));
    }

    public Task<List<UserSummary>> SummariesAsync() => throw new NotSupportedException("No unit test needs this so far.");
    public Task<bool> WantsEmailAsync(int userId) => throw new NotSupportedException("No unit test needs this so far.");
    public Task SetWantsEmailAsync(int userId, bool wants) => throw new NotSupportedException("No unit test needs this so far.");

    private User? Find(string email) => Users.Find(u => u.Email.Equals(email, StringComparison.OrdinalIgnoreCase));
}
