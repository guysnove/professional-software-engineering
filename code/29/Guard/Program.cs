static List<string> Reports(bool[] healthy, int limit)
{
    var reports = new List<string>();
    int failures = 0;
    bool down = false;
    for (int i = 0; i < healthy.Length; i++)
    {
        failures = healthy[i] ? 0 : failures + 1;
        if (!down && failures >= limit) { down = true; reports.Add($"{i}: down"); }
        else if (down && healthy[i]) { down = false; reports.Add($"{i}: up"); }
    }
    return reports;
}

Console.WriteLine(string.Join(", ", Reports([true, false, true, false, false, false, true], 2)));
