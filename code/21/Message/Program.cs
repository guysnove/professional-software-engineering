static string? Problem(string line)
{
    if (line.Trim() == "") return "empty";
    if (line.Length > 72) return "too long";
    if (line.EndsWith('.')) return "period";
    if (char.IsLower(line[0])) return "capital letter";
    if (new[] { "fix", "wip", "update", "changes" }.Contains(line.ToLowerInvariant())) return "says nothing";
    return null;
}

Console.WriteLine(Problem("Show only the overdue tasks") ?? "fine");
