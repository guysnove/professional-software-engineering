// Does each link in our documents lead somewhere?   dotnet run tools/links.cs [folder]
using System.Text.RegularExpressions;

string root = Path.GetFullPath(args.Length > 0 ? args[0] : ".");
var files = Directory.GetFiles(root, "*.md", SearchOption.AllDirectories).Where(f => !Regex.IsMatch(f, @"[\\/](bin|obj|node_modules|wwwroot)[\\/]")).Order().ToList();
int links = 0, broken = 0;

foreach (string file in files)
{
    string[] lines = WithoutCode(File.ReadAllLines(file));
    for (int i = 0; i < lines.Length; i++)
    {
        foreach (Match m in Regex.Matches(lines[i], @"\]\(([^)\s]+)\)"))
        {
            string link = m.Groups[1].Value;
            if (Regex.IsMatch(link, "^[a-z]+:")) continue;                  // https:, mailto: would need the network
            links++;
            if (Problem(file, link) is { } problem)
            {
                Console.WriteLine($"{Path.GetRelativePath(root, file)}:{i + 1}: {problem}");
                broken++;
            }
        }
    }
}
Console.WriteLine($"{files.Count} documents, {links} links, {broken} broken");
return broken == 0 ? 0 : 1;

static string? Problem(string from, string link)
{
    string[] parts = link.Split('#', 2);
    string target = parts[0].Length == 0 ? from : Path.GetFullPath(Path.Combine(Path.GetDirectoryName(from)!, Uri.UnescapeDataString(parts[0])));
    if (!File.Exists(target) && !Directory.Exists(target)) return $"there is no {parts[0]}";
    if (parts.Length < 2 || !target.EndsWith(".md", StringComparison.Ordinal)) return null;
    var headings = WithoutCode(File.ReadAllLines(target)).Where(l => Regex.IsMatch(l, "^#{1,6} ")).Select(l => Anchor(l.TrimStart('#')));
    return headings.Contains(parts[1]) ? null : $"{Path.GetFileName(target)} has no heading #{parts[1]}";
}

// GitHub makes "4. Run the tests!" into "4-run-the-tests".
static string Anchor(string heading) => Regex.Replace(heading.Trim().ToLowerInvariant(), @"[^\p{L}\p{N} _-]", "").Replace(' ', '-');

// What is between ``` is an example, and no text.
static string[] WithoutCode(string[] lines)
{
    bool code = false;
    return [.. lines.Select(l => { if (l.TrimStart().StartsWith("```", StringComparison.Ordinal)) { code = !code; return ""; } return code ? "" : Regex.Replace(l, "`[^`]*`", ""); })];
}
