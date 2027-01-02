static List<string> Skipped((string Job, string? Needs)[] jobs, string red)
{
    var blocked = new HashSet<string> { red };
    var skipped = new List<string>();
    foreach (var (job, needs) in jobs)
        if (needs is not null && blocked.Contains(needs))
        {
            blocked.Add(job);
            skipped.Add(job);
        }
    return skipped;
}

Console.WriteLine(string.Join(", ", Skipped([("test", null), ("package", "test"), ("try-out", "package")], "test")));
