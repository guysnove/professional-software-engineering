using Microsoft.EntityFrameworkCore;
using TaskFlow.Models;
using TaskFlow.Notifications;

namespace TaskFlow.Data;

// The adapter for the port: answers the questions with Entity Framework.
public class EfNotificationQueries(TaskFlowDbContext db) : INotificationQueries
{
    public async Task<User?> FindUserAsync(int id) => await db.Users.FindAsync(id);

    public async Task<TaskItem?> FindTaskAsync(int id) => await db.Tasks.FindAsync(id);

    public Task<List<TaskItem>> ReadyAfterAsync(int finishedTaskId) =>
        db.Tasks.Where(t => !t.Done
                            && db.Dependencies.Any(d => d.TaskId == t.Id && d.BlockedById == finishedTaskId)
                            && !db.Dependencies.Any(d => d.TaskId == t.Id && !d.BlockedBy!.Done))
                .ToListAsync();

    public Task<List<TaskItem>> OpenDueBetweenAsync(DateOnly first, DateOnly last) =>
        db.Tasks.Where(t => !t.Done && t.UserId != null && t.Due >= first && t.Due <= last).ToListAsync();
}
