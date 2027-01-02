static List<string> Again((string Step, string[] Reads)[] recipe, string changed)
{
    return recipe.SkipWhile(s => !s.Reads.Contains(changed)).Select(s => s.Step).ToList();
}

Console.WriteLine(string.Join(", ", Again([("restore", ["app.csproj"]), ("copy", ["Program.cs"]), ("build", [])], "Program.cs")));
