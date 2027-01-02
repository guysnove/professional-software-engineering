static List<string> Silent((string Name, int LastSeen)[] jobs, int now, int longest) =>
    [.. jobs.Where(j => now - j.LastSeen > longest).OrderBy(j => j.LastSeen).Select(j => j.Name)];

Console.WriteLine(string.Join(", ", Silent([("backup", 100), ("mail", 590), ("guard", 400)], 600, 60)));
