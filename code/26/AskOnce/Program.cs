static List<string> Labels(List<(string Title, int ProjectId)> tasks, Func<IEnumerable<int>, Dictionary<int, string>> askNames)
{
    var names = askNames(tasks.Select(t => t.ProjectId).Distinct());
    return tasks.Select(t => $"{t.Title} ({names[t.ProjectId]})").ToList();
}

var all = new Dictionary<int, string> { [1] = "Office", [2] = "Report" };
Console.WriteLine(string.Join(", ", Labels([("a", 1), ("b", 2), ("c", 1)], ids => ids.ToDictionary(i => i, i => all[i]))));
