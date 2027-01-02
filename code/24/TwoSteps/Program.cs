static List<string> Breaks(string[] oldUses, string[] newUses, string[] columns)
{
    var problems = new List<string>();
    foreach (string c in newUses)
        if (!columns.Contains(c)) problems.Add($"new needs {c}");
    foreach (string c in oldUses)
        if (!columns.Contains(c)) problems.Add($"no way back: {c}");
    return problems;
}

Console.WriteLine(string.Join(", ", Breaks(["Title"], ["Name"], ["Name"])));
