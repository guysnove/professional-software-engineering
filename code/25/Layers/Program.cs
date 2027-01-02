// Each step of the recipe: what it reads, and how many seconds it takes.
var clumsy = new Step[] { new("copy everything", "code, packages", 1), new("fetch the packages", "", 20), new("build", "", 12) };
var clever = new Step[] { new("copy the project files", "packages", 1), new("fetch the packages", "", 20), new("copy the code", "code", 1), new("build", "", 12) };

foreach (string changed in new[] { "code", "packages" })
    Console.WriteLine($"Changed: {changed,-9} clumsy {Seconds(clumsy, changed),2} s, clever {Seconds(clever, changed),2} s");

// From the first step that reads something changed, everything is done again.
static int Seconds(Step[] recipe, string changed) => recipe.SkipWhile(s => !s.Reads.Contains(changed)).Sum(s => s.Seconds);

record Step(string Name, string Reads, int Seconds);
