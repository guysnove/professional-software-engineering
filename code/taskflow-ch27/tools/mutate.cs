// Tests the tests (book 2, chapter 19): makes one small mistake after the other in a file, and looks whether a unit test notices it.
//   dotnet run tools/mutate.cs TaskFlow.Domain/Models/PriorityRules.cs
// It works on a copy. For large projects, there is Stryker.NET, which knows many more kinds of mistakes.
using System.Diagnostics;
using System.Text.RegularExpressions;

(string From, string To)[] mistakes =
[
    (">=", ">"), ("<=", "<"), (" > ", " >= "), (" < ", " <= "), ("==", "!="), ("!=", "=="), ("&&", "||"), ("||", "&&"),
    (" + ", " - "), (" - ", " + "), ("++", "--"), ("true", "false"), ("false", "true"), ("(!", "("), ("is null", "is not null"), ("is not null", "is null"),
];

string file = args[0];
string copy = Path.Combine(Path.GetTempPath(), $"taskflow-mutants-{Guid.NewGuid():N}");
foreach (string source in Directory.GetFiles(".", "*", SearchOption.AllDirectories).Where(f => !Regex.IsMatch(f, @"[\\/](bin|obj|wwwroot[\\/]lib)[\\/]")))
{
    string target = Path.Combine(copy, source);
    Directory.CreateDirectory(Path.GetDirectoryName(target)!);
    File.Copy(source, target);
}

string[] lines = File.ReadAllLines(file);
if (!Noticed()) Console.WriteLine("All tests are green without a mistake. Now one after the other:");
else { Console.WriteLine("The tests are red already. Repair them first."); return 1; }

int caught = 0, survived = 0;
for (int i = 0; i < lines.Length; i++)
{
    string code = lines[i].Split("//")[0];
    if (code.TrimStart().StartsWith('[')) continue;                      // attributes
    var places = mistakes.SelectMany(m => Regex.Matches(code, Regex.Escape(m.From)).Select(x => (x.Index, x.Length, m.To)))
        .Concat(Regex.Matches(code, @"\b\d+\b").Select(x => (x.Index, x.Length, To: (int.Parse(x.Value) + 1).ToString())));      // 5 becomes 6
    foreach (var (at, length, to) in places)
    {
        if (code[..at].Count(c => c == '"') % 2 == 1) continue;          // inside a text
        string[] wrong = [.. lines];
        wrong[i] = code[..at] + to + code[(at + length)..];
        File.WriteAllLines(Path.Combine(copy, file), wrong);
        if (Noticed()) { caught++; continue; }
        survived++;
        Console.WriteLine($"SURVIVED  line {i + 1}: “{code.Substring(at, length).Trim()}” became “{to.Trim()}” in: {lines[i].Trim()}");
    }
}
Console.WriteLine($"{caught} of {caught + survived} mistakes were noticed.");
Directory.Delete(copy, recursive: true);
return 0;

// Red tests, or a compiler that refuses it: both are fine.
bool Noticed()
{
    var info = new ProcessStartInfo("dotnet", ["test", "TaskFlow.Tests/TaskFlow.Tests.csproj", "--nologo", "-v", "q", "--filter", "FullyQualifiedName~Tests.Unit"])
    { WorkingDirectory = copy, RedirectStandardOutput = true, RedirectStandardError = true };
    using var run = Process.Start(info)!;
    run.OutputDataReceived += (_, _) => { };
    run.BeginOutputReadLine();
    run.BeginErrorReadLine();
    if (!run.WaitForExit(TimeSpan.FromMinutes(2))) { run.Kill(entireProcessTree: true); return true; }    // an endless loop
    return run.ExitCode != 0;
}
