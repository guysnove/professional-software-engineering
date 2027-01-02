using TaskFlow.Models;

namespace TaskFlow.Services;

// Book 2, chapter 9: which tasks does the list show, and in which order? No web request here, so it is easy to test.
public sealed record TaskListQuery(string Show, string Sort, int? Project, string? Search)
{
    // Turns the raw values of the address into clean ones. Unknown values become the usual ones.
    public static TaskListQuery From(string? show, string? sort, int? project, string? search) =>
        new(show is "open" or "overdue" ? show : "all", sort is "priority" or "title" ? sort : "due", project, search);

    public List<TaskItem> Apply(List<TaskItem> tasks, DateOnly today)
    {
        var chosen = TaskSearch.Filter(tasks, Search)
                               .Where(t => Project is null || t.ProjectId == Project)
                               .Where(t => Show switch { "open" => !t.Done, "overdue" => t.IsOverdue(today), _ => true });
        return (Sort switch
        {
            "priority" => chosen.OrderBy(t => t.Done).ThenBy(t => PriorityRank(PriorityRules.For(t, today).Level)),    // book 2, chapter 19
            "title" => chosen.OrderBy(t => t.Done).ThenBy(t => t.Title),
            _ => chosen,                                          // as they come: by due date
        }).ToList();
    }

    // High first, then Medium, then Low.
    private static int PriorityRank(string priority) => priority switch
    {
        "High" => 0,
        "Medium" => 1,
        _ => 2,
    };
}
