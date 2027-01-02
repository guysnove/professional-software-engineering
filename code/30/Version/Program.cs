Console.WriteLine(Next("1.0.3", ["fix"]));
Console.WriteLine(Next("1.0.3", ["fix", "new", "fix"]));
Console.WriteLine(Next("1.0.3", ["new", "breaks"]));

static string Next(string version, string[] changes)
{
    int[] v = [.. version.Split('.').Select(int.Parse)];
    if (changes.Contains("breaks")) return $"{v[0] + 1}.0.0";             // whoever relies on us has to do something
    if (changes.Contains("new")) return $"{v[0]}.{v[1] + 1}.0";           // there is more, and the old things go on working
    return $"{v[0]}.{v[1]}.{v[2] + 1}";                                   // only repaired
}
