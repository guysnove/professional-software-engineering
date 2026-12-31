string[] projects = ["Move", "Website", "Party"];
(string Project, int Day, bool Done)[] tasks =
    [("Move", 9, false), ("Website", 4, false), ("Move", 3, false), ("Party", 7, true), ("Website", 2, true)];

long looks = 0;
foreach (string p in projects)                                          // reads all tasks for each project
{
    var mine = tasks.Where(t => { looks++; return t.Project == p && !t.Done; }).ToList();
    Console.WriteLine($"{p}: {mine.Count} open, next on day {(mine.Count == 0 ? "-" : mine.Min(t => t.Day))}");
}
Console.WriteLine($"{looks} looks at tasks\n");

looks = 0;
var open = tasks.Where(t => { looks++; return !t.Done; }).ToLookup(t => t.Project);   // reads all tasks once
foreach (string p in projects)
    Console.WriteLine($"{p}: {open[p].Count()} open, next on day {(open[p].Any() ? open[p].Min(t => t.Day) : "-")}");
Console.WriteLine($"{looks} looks at tasks");
