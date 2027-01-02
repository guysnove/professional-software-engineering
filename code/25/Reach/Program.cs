static bool CanReach(string from, string to, Dictionary<string, string[]> networks, HashSet<string> published)
{
    if (from == "my computer") return published.Contains(to);
    return networks.Values.Any(n => n.Contains(from) && n.Contains(to));
}

Console.WriteLine(CanReach("my computer", "db", new() { ["net"] = ["app", "db"] }, ["app"]));
