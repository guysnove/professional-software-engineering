using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Options;
using TaskFlow.Models;
using TaskFlow.Services;
using TaskFlow.Settings;

namespace TaskFlow.Caching;

// Book 2, chapter 27: the two numbers in the menu are on EACH page, and change rarely. So this wrapper remembers them.
//   - One note for each user and day. It is forgotten after TaskFlow:SecondsToRemember (0: never remember anything).
//   - Each change that goes through here throws the note of this user away.
//   - What does not go through here is noticed only when the time is up: a second copy of TaskFlow, or somebody with SQL.
public class RememberedDueCounts(ITaskRepository inner, IMemoryCache notes, ICurrentUser user, IOptions<TaskFlowOptions> options) : ITaskRepository
{
    private string Key => $"due-{user.Id}";

    public async Task<DueCounts> CountDueAsync(DateOnly today, int soonDays)
    {
        int seconds = options.Value.SecondsToRemember;
        if (seconds == 0) return await inner.CountDueAsync(today, soonDays);
        if (notes.TryGetValue(Key, out (DateOnly Day, int Days, DueCounts Counts) note) && note.Day == today && note.Days == soonDays) return note.Counts;

        var counts = await inner.CountDueAsync(today, soonDays);
        notes.Set(Key, (today, soonDays, counts), TimeSpan.FromSeconds(seconds));
        return counts;
    }

    public Task<TaskItem> AddAsync(TaskInput input) => ChangeAsync(() => inner.AddAsync(input));
    public Task<SaveResult> UpdateAsync(int id, TaskInput input) => ChangeAsync(() => inner.UpdateAsync(id, input));
    public Task<bool> MarkDoneAsync(int id) => ChangeAsync(() => inner.MarkDoneAsync(id));
    public Task<bool> DeleteAsync(int id) => ChangeAsync(() => inner.DeleteAsync(id));

    // First change, then forget. The other way around, a page in between could remember the old numbers again.
    private async Task<T> ChangeAsync<T>(Func<Task<T>> change)
    {
        try { return await change(); }
        finally { notes.Remove(Key); }
    }

    public Task<List<TaskItem>> GetAllAsync() => inner.GetAllAsync();
    public Task<Dictionary<int, StepCount>> CountStepsAsync(IReadOnlyCollection<int> taskIds) => inner.CountStepsAsync(taskIds);
    public Task<TaskItem?> FindAsync(int id) => inner.FindAsync(id);
    public Task<(List<TaskItem> Tasks, int Total)> PageAsync(bool? done, int page, int? size, CancellationToken cancel = default) => inner.PageAsync(done, page, size, cancel);
}
