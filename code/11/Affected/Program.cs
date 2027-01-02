static List<string> Affected(Dictionary<string, string[]> uses, string changed)
{
    var found = new HashSet<string>();
    var waiting = new Queue<string>([changed]);
    while (waiting.TryDequeue(out string? module))
        foreach (var (user, targets) in uses)
            if (targets.Contains(module) && found.Add(user)) waiting.Enqueue(user);
    return [.. found.Order()];
}

Console.WriteLine(string.Join(", ", Affected(new() { ["Web"] = ["Services"], ["Services"] = ["Data"], ["Mail"] = [] }, "Data")));
