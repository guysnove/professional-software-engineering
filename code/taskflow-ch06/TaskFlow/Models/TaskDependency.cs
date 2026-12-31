namespace TaskFlow.Models;

// Book 2, chapter 4: one row means "Task cannot start until BlockedBy is done".
// One row is one arrow of a graph, from BlockedBy to Task.
public class TaskDependency
{
    public int TaskId { get; set; }              // the task that waits
    public TaskItem? Task { get; set; }

    public int BlockedById { get; set; }         // the task it waits for
    public TaskItem? BlockedBy { get; set; }
}
