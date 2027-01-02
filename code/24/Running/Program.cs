static string? Running((string Version, bool Healthy)[] deliveries)
{
    string? now = null;
    foreach (var (version, healthy) in deliveries)
        if (healthy) now = version;
    return now;
}

Console.WriteLine(Running([("1.1", true), ("1.2", false)]));
