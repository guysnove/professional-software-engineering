// Shows which folder of TaskFlow uses which other folder:  dotnet run tools/modules.cs
using System.Text.RegularExpressions;

string root = Directory.Exists("TaskFlow") ? "TaskFlow" : throw new DirectoryNotFoundException("Start this in the folder of TaskFlow.slnx.");
var files = Directory.EnumerateFiles(root, "*.cs", SearchOption.AllDirectories)
    .Select(f => (Path: Path.GetRelativePath(root, f).Split(Path.DirectorySeparatorChar), Text: string.Join('\n', File.ReadLines(f).Select(l => l.Split("//")[0]).Where(l => !l.StartsWith("namespace")))))
    .Where(f => f.Path.Length > 1 && f.Path[0] is not ("bin" or "obj" or "Migrations"))
    .GroupBy(f => f.Path[0]).OrderBy(g => g.Key, StringComparer.Ordinal);

foreach (var module in files)
{
    var targets = module.SelectMany(f => Regex.Matches(f.Text, @"\bTaskFlow\.(\w+)").Select(m => m.Groups[1].Value).Distinct())
        .Where(to => to != module.Key).GroupBy(to => to).OrderBy(g => g.Key, StringComparer.Ordinal);
    Console.WriteLine($"{module.Key,-15}{string.Join("  ", targets.Select(t => $"{t.Key} {t.Count()}"))}");
}
