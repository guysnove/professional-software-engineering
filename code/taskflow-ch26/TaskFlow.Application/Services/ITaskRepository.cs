using TaskFlow.Models;

namespace TaskFlow.Services;

// What TaskFlow needs from "somewhere that stores tasks".
// Since Chapter 23 every method is asynchronous: a database answers over time,
// and while a request waits, the server can work on other requests.
public interface ITaskRepository
{
    Task<List<TaskItem>> GetAllAsync();                            // with their projects, and without their steps
    Task<Dictionary<int, StepCount>> CountStepsAsync(IReadOnlyCollection<int> taskIds);     // Book 2, chapter 26. Tasks without steps are missing
    // Book 2, chapter 15: one page for the API, and how many there are in total. Without a size: all of them.
    Task<(List<TaskItem> Tasks, int Total)> PageAsync(bool? done, int page, int? size, CancellationToken cancel = default);
    Task<DueCounts> CountDueAsync(DateOnly today, int soonDays);   // Book 2, chapter 5
    Task<TaskItem?> FindAsync(int id);
    Task<TaskItem> AddAsync(TaskInput input);
    Task<SaveResult> UpdateAsync(int id, TaskInput input);    // Chapter 24: Saved, NotFound or Conflict
    Task<bool> MarkDoneAsync(int id);
    Task<bool> DeleteAsync(int id);                           // Chapter 24
}

// Book 2, chapter 5: two numbers for the line at the top of each page.
public record DueCounts(int Overdue, int DueSoon);

// The three ways an update can end (Chapter 24).
public enum SaveResult
{
    Saved,
    NotFound,
    Conflict,      // someone else saved the task after this form was shown
    NameTaken,     // projects only: another project already has this name
}
