static List<string> Story((int Time, string Trace, string Text)[] lines, string trace) =>
    [.. lines.Where(l => l.Trace == trace).OrderBy(l => l.Time).Select(l => l.Text)];

Console.WriteLine(string.Join(" | ", Story([(3, "a", "refused"), (1, "a", "arrived"), (2, "b", "arrived")], "a")));
