static List<string> Forbidden(Dictionary<string, string[]> uses, Dictionary<string, string[]> allowed)
{
    var result = new List<string>();
    foreach (var (module, targets) in uses)
        foreach (string target in targets)
            if (!allowed.TryGetValue(module, out var list) || !list.Contains(target)) result.Add($"{module} uses {target}");
    return result;
}

Console.WriteLine(string.Join("; ", Forbidden(
    new() { ["Web"] = ["Services", "Data"], ["Services"] = ["Data"] },
    new() { ["Web"] = ["Services"], ["Services"] = ["Data"] })));
