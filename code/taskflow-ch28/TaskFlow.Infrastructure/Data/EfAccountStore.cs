using Microsoft.EntityFrameworkCore;
using TaskFlow.Models;
using TaskFlow.Services;

namespace TaskFlow.Data;

public class EfAccountStore(TaskFlowDbContext db) : IAccountStore
{
    public Task<bool> EmailTakenAsync(string email) => db.Users.AnyAsync(u => u.Email == email);

    public async Task<bool> AddAsync(User user)
    {
        await using var unit = await db.Database.BeginTransactionAsync();       // book 2, chapter 20: only one at a time from here on
        user.IsAdmin = !await db.Users.AnyAsync();
        db.Users.Add(user);
        try
        {
            await db.SaveChangesAsync();
            await unit.CommitAsync();
            return true;
        }
        catch (DbUpdateException)                          // the unique index: same email, same moment
        {
            db.ChangeTracker.Clear();
            return false;
        }
    }

    // Tasks and projects from before accounts existed belong to nobody.
    public async Task<(int Tasks, int Projects)> AdoptOrphansAsync(int userId) =>
        (await db.Tasks.Where(t => t.UserId == null).ExecuteUpdateAsync(s => s.SetProperty(t => t.UserId, userId)),
         await db.Projects.Where(p => p.UserId == null).ExecuteUpdateAsync(s => s.SetProperty(p => p.UserId, userId)));

    public Task<User?> FindByEmailAsync(string email) => db.Users.FirstOrDefaultAsync(u => u.Email == email);

    public Task SaveAsync(User user) => db.SaveChangesAsync();     // the context knows what has changed

    public Task<List<UserSummary>> SummariesAsync() =>
        db.Users.OrderBy(u => u.Id)
                .Select(u => new UserSummary(u.Id, u.Email, u.DisplayName, u.CreatedOn, u.IsAdmin, u.Tasks.Count))
                .ToListAsync();

    public Task<bool> WantsEmailAsync(int userId) =>
        db.Users.Where(u => u.Id == userId).Select(u => u.EmailNotifications).SingleAsync();

    public Task SetWantsEmailAsync(int userId, bool wants) =>
        db.Users.Where(u => u.Id == userId).ExecuteUpdateAsync(set => set.SetProperty(u => u.EmailNotifications, wants));
}
