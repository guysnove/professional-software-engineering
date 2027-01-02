using Microsoft.EntityFrameworkCore;
using TaskFlow.Common;
using TaskFlow.Models;
using TaskFlow.Services;

namespace TaskFlow.Data;

// TaskFlow's tasks, kept in the database through Entity Framework Core.
// Since Chapter 25, every query only sees the signed-in user's tasks.
public class EfTaskRepository : ITaskRepository
{
    private readonly TaskFlowDbContext _db;
    private readonly TimeProvider _time;
    private readonly ICurrentUser _user;

    public EfTaskRepository(TaskFlowDbContext db, TimeProvider time, ICurrentUser user)
    {
        _db = db;
        _time = time;
        _user = user;
    }

    // The starting point of every query: this user's tasks, and nobody else's.
    private IQueryable<TaskItem> MyTasks()
    {
        int userId = _user.Id;
        return _db.Tasks.Where(t => t.UserId == userId);
    }

    // Unfinished first, then by due date, tasks without a date last (as in Chapter 22's SQL).
    // Include: each task's project comes in the same query (a LEFT JOIN), not one query per task.
    // Without the steps: for 2,000 tasks, they were 6,000 rows, and the list shows 50 tasks (book 2, chapter 26). See CountStepsAsync.
    public Task<List<TaskItem>> GetAllAsync()
    {
        return MyTasks()
                  .AsNoTracking()
                  .Include(t => t.Project)
                  .OrderBy(t => t.Done)
                  .ThenBy(t => t.Due == null)
                  .ThenBy(t => t.Due)
                  .ToListAsync();
    }

    // Book 2, chapter 26: one query for all tasks of a page together, and not one for each task.
    public async Task<Dictionary<int, StepCount>> CountStepsAsync(IReadOnlyCollection<int> taskIds)
    {
        int userId = _user.Id;
        return await _db.Steps.Where(s => s.TaskItem!.UserId == userId && taskIds.Contains(s.TaskItemId))
                              .GroupBy(s => s.TaskItemId)
                              .Select(g => new { g.Key, All = g.Count(), Done = g.Count(s => s.Done) })
                              .ToDictionaryAsync(x => x.Key, x => new StepCount(x.Done, x.All));
    }

    // Book 2, chapter 15: filter, count and cut in the database. The order ends with the Id. Otherwise, two tasks
    // with the same date could change places between two requests, and one of them would be on no page at all.
    public async Task<(List<TaskItem> Tasks, int Total)> PageAsync(bool? done, int page, int? size, CancellationToken cancel = default)
    {
        var tasks = MyTasks().AsNoTracking().Where(t => done == null || t.Done == done);
        var sorted = tasks.Include(t => t.Project)
                          .OrderBy(t => t.Done).ThenBy(t => t.Due == null).ThenBy(t => t.Due).ThenBy(t => t.Id);
        var chosen = size is int n ? sorted.Skip((page - 1) * n).Take(n) : sorted;
        return (await chosen.ToListAsync(cancel), await tasks.CountAsync(cancel));
    }

    // Book 2, chapter 5: the database counts, and only two numbers come back.
    // The same rules as TaskItem.IsOverdue and IsDueSoon. DueCountsTests compares the two.
    public async Task<DueCounts> CountDueAsync(DateOnly today, int soonDays)
    {
        var open = MyTasks().Where(t => !t.Done && t.Due != null);
        DateOnly last = today.AddDays(soonDays);
        return new DueCounts(
            await open.CountAsync(t => t.Due < today),
            await open.CountAsync(t => t.Due >= today && t.Due <= last));
    }

    public Task<TaskItem?> FindAsync(int id)
    {
        return MyTasks().AsNoTracking()
                        .Include(t => t.Project)
                        .Include(t => t.Steps.OrderBy(s => s.Position))   // Chapter 30: in order
                        .FirstOrDefaultAsync(t => t.Id == id);
    }

    public async Task<TaskItem> AddAsync(TaskInput input)
    {
        var task = new TaskItem
        {
            Title = input.Title!.Trim(),
            Priority = input.Priority,
            Due = input.Due,
            Notes = input.Notes,
            ProjectId = input.ProjectId,
            CreatedOn = _time.Today(),
            UserId = _user.Id,                      // Chapter 25: the new task is yours
        };
        _db.Tasks.Add(task);
        await _db.SaveChangesAsync();               // INSERT; the database fills in task.Id
        return task;
    }

    public async Task<SaveResult> UpdateAsync(int id, TaskInput input)
    {
        // Tracked: EF notices the changes below. (Not FindAsync: it can't add "and it's mine".)
        var task = await MyTasks().FirstOrDefaultAsync(t => t.Id == id);
        if (task is null)
        {
            return SaveResult.NotFound;
        }

        // The version the form was shown with becomes the "original" value, so the UPDATE
        // only succeeds if nobody has saved this task since: ... WHERE Id = @id AND Version = @v
        _db.Entry(task).Property(t => t.Version).OriginalValue = input.Version;

        task.Title = input.Title!.Trim();
        task.Priority = input.Priority;
        task.Due = input.Due;
        task.Notes = input.Notes;
        task.ProjectId = input.ProjectId;
        task.Version = input.Version + 1;           // the next version
        try
        {
            await _db.SaveChangesAsync();           // UPDATE, only for the columns that changed
            return SaveResult.Saved;
        }
        catch (DbUpdateConcurrencyException)
        {
            return SaveResult.Conflict;             // 0 rows matched: someone else saved first
        }
    }

    public async Task<bool> MarkDoneAsync(int id)
    {
        int rows = await MyTasks()
                            .Where(t => t.Id == id)
                            .ExecuteUpdateAsync(set => set
                                .SetProperty(t => t.Done, true)
                                .SetProperty(t => t.Version, t => t.Version + 1));
        return rows == 1;                            // 0 rows: no task with that id
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var task = await MyTasks().FirstOrDefaultAsync(t => t.Id == id);
        if (task is null)
        {
            return false;
        }
        _db.Tasks.Remove(task);                     // marked Deleted...
        await _db.SaveChangesAsync();               // ...DELETE sent here
        return true;
    }
}
