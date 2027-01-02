using Microsoft.EntityFrameworkCore;
using TaskFlow.Models;
using TaskFlow.Services;

namespace TaskFlow.Data;

public class EfDependencyRepository(TaskFlowDbContext db, ICurrentUser user) : IDependencyRepository
{
    private IQueryable<TaskItem> MyTasks()
    {
        int userId = user.Id;
        return db.Tasks.Where(t => t.UserId == userId);
    }

    private IQueryable<TaskDependency> MyDependencies()
    {
        int userId = user.Id;
        return db.Dependencies.Where(d => d.Task!.UserId == userId);
    }

    public Task<List<TaskItem>> GetBlockersAsync(int taskId) =>
        MyDependencies().Where(d => d.TaskId == taskId).Select(d => d.BlockedBy!).OrderBy(t => t.Title).ToListAsync();

    public async Task<List<TaskChoice>> GetChoicesAsync(int taskId)
    {
        var already = await MyDependencies().Where(d => d.TaskId == taskId).Select(d => d.BlockedById).ToListAsync();
        return await MyTasks().Where(t => t.Id != taskId && !already.Contains(t.Id)).OrderBy(t => t.Title)
                              .Select(t => new TaskChoice(t.Id, t.Title)).ToListAsync();
    }

    public async Task<(AddDependencyResult, string?)> AddAsync(int taskId, int blockerId)
    {
        // Book 2, chapter 14: look and write as one unit. SQLite lets only one writer in, so a second request
        // waits here until the first one is finished, and then it sees what the first one has written.
        await using var transaction = await db.Database.BeginTransactionAsync();

        // Both tasks must exist and be yours. The answer does not say which of the two is missing.
        var titles = await MyTasks().Where(t => t.Id == taskId || t.Id == blockerId)
                                    .ToDictionaryAsync(t => t.Id, t => t.Title);
        if (!titles.TryGetValue(taskId, out string? title) || !titles.TryGetValue(blockerId, out string? blockerTitle))
        {
            return (AddDependencyResult.NotFound, null);
        }

        var existing = await MyDependencies().Select(d => new { d.TaskId, d.BlockedById }).ToListAsync();
        if (existing.Any(d => d.TaskId == taskId && d.BlockedById == blockerId))
        {
            return (AddDependencyResult.Refused, $"\"{title}\" already waits for \"{blockerTitle}\".");
        }

        var cycle = DependencyGraph.CycleIfAdded(existing.Select(d => (d.TaskId, d.BlockedById)), taskId, blockerId);
        if (cycle is not null)
        {
            var names = await MyTasks().Where(t => cycle.Contains(t.Id)).ToDictionaryAsync(t => t.Id, t => t.Title);
            string circle = string.Join(" → ", cycle.Select(id => names[id]));
            return (AddDependencyResult.Refused, $"That would create a loop where nothing can start: {circle}");
        }

        db.Dependencies.Add(new TaskDependency { TaskId = taskId, BlockedById = blockerId });
        await db.SaveChangesAsync();
        await transaction.CommitAsync();                   // every other way out of this method takes all back
        return (AddDependencyResult.Added, null);
    }

    public async Task<bool> RemoveAsync(int taskId, int blockerId) =>
        await MyDependencies().Where(d => d.TaskId == taskId && d.BlockedById == blockerId).ExecuteDeleteAsync() == 1;
}
