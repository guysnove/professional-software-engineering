static List<string> Calls((int Second, bool Works)[] calls, int limit, int pause)
{
    var result = new List<string>();
    int failures = 0, openUntil = int.MinValue;
    foreach (var (second, works) in calls)
    {
        if (second < openUntil) { result.Add("skipped"); continue; }
        result.Add(works ? "ok" : "failed");
        failures = works ? 0 : failures + 1;
        if (failures >= limit) openUntil = second + pause;
    }
    return result;
}

Console.WriteLine(string.Join(" ", Calls([(0, false), (1, false), (2, true), (11, true)], 2, 10)));
