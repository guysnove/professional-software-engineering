Console.WriteLine(string.Join("; ", Breaks(["id", "title", "author"], ["id", "title", "authors"])));

static List<string> Breaks(string[] before, string[] now) => [.. before.Except(now)];
