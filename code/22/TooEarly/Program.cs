static List<string> TooEarly(string[] order, Dictionary<string, string> needs)
{
    var there = new HashSet<string>();
    var early = new List<string>();
    foreach (string story in order)
    {
        if (needs.TryGetValue(story, out string? need) && !there.Contains(need)) early.Add(story);
        there.Add(story);
    }
    return early;
}

Console.WriteLine(string.Join(", ", TooEarly(["assign", "team"], new() { ["assign"] = "team" })));
