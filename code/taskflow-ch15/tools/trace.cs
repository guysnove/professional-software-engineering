// Which tests belong to which requirement?   dotnet run tools/trace.cs
using System.Text.RegularExpressions;

// 1. The requirements: rows of the tables that start with an id.
var needs = new List<(string Id, bool Wont)>();
var known = new HashSet<string>();
foreach (string file in Directory.GetFiles("docs/requirements", "*.md").Order())
{
    foreach (string line in File.ReadLines(file))
    {
        var m = Regex.Match(line, @"^\| (N?FR-[A-Z]+-\d+) \|");
        if (m.Success && known.Add(m.Groups[1].Value)) needs.Add((m.Groups[1].Value, line.EndsWith("| Won't |")));
    }
}

// 2. The tests: each test class or method can carry Trait("Req", "FR-...").
var tests = new List<(string Id, string Class)>();
var withoutId = new List<string>();
foreach (string file in Directory.GetFiles("TaskFlow.Tests", "*Tests.cs", SearchOption.AllDirectories).Where(f => !f.Contains("obj")).Order())
{
    string name = Path.GetFileNameWithoutExtension(file);
    var ids = Regex.Matches(File.ReadAllText(file), @"Trait\(""Req"", ""([^""]+)""\)").Select(m => m.Groups[1].Value).Distinct().ToList();
    if (ids.Count == 0) withoutId.Add(name);
    tests.AddRange(ids.Select(id => (id, name)));
}

// 3. The report.
var classes = tests.ToLookup(t => t.Id, t => t.Class);
foreach (var (id, wont) in needs)
    Console.WriteLine($"{id,-12} {(wont ? "not planned" : classes[id].Any() ? string.Join(", ", classes[id]) : "NO TEST YET")}");
var planned = needs.Where(n => !n.Wont).ToList();
Console.WriteLine($"\n{planned.Count(n => classes[n.Id].Any())} of {planned.Count} requirements have a test.");
Console.WriteLine($"Test classes without a requirement: {(withoutId.Count == 0 ? "none" : string.Join(", ", withoutId))}");
Console.WriteLine($"Tests for unknown requirements: {(tests.Any(t => !known.Contains(t.Id)) ? string.Join(", ", tests.Where(t => !known.Contains(t.Id))) : "none")}");
