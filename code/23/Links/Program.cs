using System.Text.RegularExpressions;

var documents = new Dictionary<string, string>
{
    ["README.md"] = "# Shop\nBegin [here](setup.md). Questions? See [the settings](settings.md).",
    ["setup.md"]  = "# Setup\n## 1. Get the code\n## 2. Run the tests!\nAnd then [sign in](api.md#auth).",
    ["api.md"]    = "# API\n## Authentication\nFirst [run the tests](setup.md#2-run-the-tests).",
};

foreach (var (file, text) in documents)
    foreach (Match m in Regex.Matches(text, @"\]\((.+?)\)"))
    {
        string[] parts = m.Groups[1].Value.Split('#');
        string problem = !documents.TryGetValue(parts[0], out string? target) ? "no such file"
            : parts.Length > 1 && !Headings(target).Contains(parts[1]) ? "no such heading"
            : "ok";
        Console.WriteLine($"{file,-10} -> {m.Groups[1].Value,-28} {problem}");
    }

static IEnumerable<string> Headings(string text) => text.Split('\n').Where(l => l.StartsWith('#')).Select(l => Anchor(l.TrimStart('#')));

static string Anchor(string heading) => Regex.Replace(heading.Trim().ToLower(), @"[^\w -]", "").Replace(' ', '-');
