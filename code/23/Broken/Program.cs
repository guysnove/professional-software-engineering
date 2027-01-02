static int MinutesBroken(string[] log)
{
    int total = 0;
    TimeOnly? since = null;
    foreach (string line in log)
    {
        var time = TimeOnly.ParseExact(line[..5], "HH:mm");
        bool broken = line.EndsWith("broken");
        if (broken) since ??= time;
        else if (since is { } from)
        {
            total += (int)(time - from).TotalMinutes;
            since = null;
        }
    }
    return total;
}

Console.WriteLine(MinutesBroken(["10:42 broken", "10:55 works"]));
