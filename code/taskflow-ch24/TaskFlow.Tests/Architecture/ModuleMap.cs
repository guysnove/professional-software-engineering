using System.Text.RegularExpressions;

namespace TaskFlow.Tests.Architecture;

// Book 2, chapter 11: which folder of TaskFlow uses which other folder, read from the source code.
// Since chapter 12, it looks at all four projects.
// It sees "using TaskFlow.X;" and full names such as TaskFlow.X.Something. Comments are ignored.
public static class ModuleMap
{
    public static SortedDictionary<string, SortedSet<string>> Read(params string[] projectFolders)
    {
        var uses = new SortedDictionary<string, SortedSet<string>>(StringComparer.Ordinal);
        foreach (var (folder, file) in projectFolders.SelectMany(f => Directory.EnumerateFiles(f, "*.cs", SearchOption.AllDirectories).Select(file => (f, file))))
        {
            string[] path = Path.GetRelativePath(folder, file).Split(Path.DirectorySeparatorChar);
            if (path.Length < 2 || path[0] is "bin" or "obj" or "Migrations") continue;     // not a module

            if (!uses.TryGetValue(path[0], out var targets)) uses[path[0]] = targets = new(StringComparer.Ordinal);
            foreach (string line in File.ReadLines(file).Select(l => l.Split("//")[0]).Where(l => !l.StartsWith("namespace", StringComparison.Ordinal)))
            {
                foreach (Match m in Regex.Matches(line, @"\bTaskFlow\.(\w+)"))
                {
                    if (m.Groups[1].Value != path[0]) targets.Add(m.Groups[1].Value);
                }
            }
        }
        return uses;
    }

    // A circle such as "Data -> Services -> Data", or null.
    public static string? FindCircle(SortedDictionary<string, SortedSet<string>> uses)
    {
        var finished = new HashSet<string>();
        return uses.Keys.Select(start => Visit(start, [])).FirstOrDefault(circle => circle is not null);

        string? Visit(string module, List<string> path)
        {
            if (path.Contains(module)) return string.Join(" -> ", path.SkipWhile(m => m != module).Append(module));
            if (finished.Contains(module) || !uses.TryGetValue(module, out var targets)) return null;
            string? circle = targets.Select(t => Visit(t, [.. path, module])).FirstOrDefault(c => c is not null);
            finished.Add(module);
            return circle;
        }
    }
}
