static List<string> Unreachable(Dictionary<string, string[]> links)
{
    var seen = new HashSet<string> { "README" };
    var next = new Queue<string>(["README"]);
    while (next.TryDequeue(out string? page))
        foreach (string target in links.GetValueOrDefault(page, []))
            if (seen.Add(target)) next.Enqueue(target);
    return links.Keys.Where(p => !seen.Contains(p)).Order().ToList();
}

Console.WriteLine(string.Join(", ", Unreachable(new() { ["README"] = ["setup"], ["setup"] = [], ["old"] = ["setup"] })));
