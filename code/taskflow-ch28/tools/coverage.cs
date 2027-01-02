// Shows which lines of the business logic no unit test runs (book 2, chapter 17).
//   dotnet run tools/coverage.cs             only the unit tests
//   dotnet run tools/coverage.cs all         all tests
//   dotnet run tools/coverage.cs --floor 75  red if it is less (book 2, chapter 19). A floor against slow decay, and not a goal
using System.Diagnostics;
using System.Globalization;
using System.Text.RegularExpressions;
using System.Xml.Linq;

string folder = Path.Combine(Path.GetTempPath(), $"taskflow-coverage-{Guid.NewGuid():N}");
int floor = Array.IndexOf(args, "--floor") is var at and >= 0 ? int.Parse(args[at + 1], CultureInfo.InvariantCulture) : 0;
string filter = args.Contains("all") ? "Category!=Growth" : "FullyQualifiedName~Tests.Unit";
var run = Process.Start("dotnet", ["test", "TaskFlow.slnx", "--nologo", "--filter", filter,
                                   "--collect", "XPlat Code Coverage", "--results-directory", folder]);
run.WaitForExit();
if (run.ExitCode != 0) return run.ExitCode;

var report = XDocument.Load(Directory.GetFiles(folder, "coverage.cobertura.xml", SearchOption.AllDirectories).Single());
Directory.Delete(folder, recursive: true);

// A class can appear several times, for example for its asynchronous methods. So we group by file.
var files =
    from c in report.Descendants("class")
    let file = Regex.Match(((string)c.Attribute("filename")!).Replace('\\', '/'), @"TaskFlow\.(Domain|Application)/.*")
    where file.Success
    group c by file.Value into f
    let lines = f.Elements("lines").Elements("line").GroupBy(l => (int)l.Attribute("number")!)
                 .ToDictionary(l => l.Key, l => l.Max(x => (int)x.Attribute("hits")!))
    select new { Name = f.Key, All = lines.Count, Ran = lines.Count(l => l.Value > 0), Missing = lines.Where(l => l.Value == 0).Select(l => l.Key).Order() };

var sorted = files.OrderBy(f => (double)f.Ran / f.All).ToList();
Console.WriteLine();
foreach (var f in sorted.Where(f => f.Ran < f.All))
    Console.WriteLine($"{100.0 * f.Ran / f.All,4:0} %  {f.Name}  never ran: {string.Join(", ", f.Missing.Take(8))}{(f.Missing.Count() > 8 ? " …" : "")}");
double percent = 100.0 * sorted.Sum(f => f.Ran) / sorted.Sum(f => f.All);
Console.WriteLine(string.Create(CultureInfo.InvariantCulture, $"{percent:0.0} % of {sorted.Sum(f => f.All)} lines of the business logic ran."));
if (percent >= floor) return 0;
Console.WriteLine($"This is less than the floor of {floor} %. Which rule has no test?");
return 1;
