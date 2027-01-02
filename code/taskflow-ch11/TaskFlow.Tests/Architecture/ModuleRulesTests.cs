namespace TaskFlow.Tests.Architecture;

// The design from docs/design/modules.md, as a test. Change both together.
public class ModuleRulesTests
{
    private static readonly Dictionary<string, string[]> Allowed = new()
    {
        // The web: turns requests into calls, and results into pages. It never touches Data.
        ["Controllers"] = ["Common", "Models", "Notifications", "Services", "Settings"],
        ["Api"] = ["Common", "Models", "Notifications", "Services", "Settings"],
        ["ViewComponents"] = ["Common", "Models", "Notifications", "Services", "Settings"],
        ["TagHelpers"] = [],
        ["Middleware"] = [],
        // The rules
        ["Notifications"] = ["Common", "Data", "Models", "Services", "Settings"],
        ["Services"] = ["Common", "Data", "Models", "Settings"],
        // The base
        ["Data"] = ["Common", "Models"],
        ["Models"] = [],
        ["Settings"] = [],
        ["Common"] = [],
    };

    private static readonly SortedDictionary<string, SortedSet<string>> Real = ModuleMap.Read(ProjectFolder());

    [Fact]
    public void ModulesUseOnly_WhatTheDesignAllows()
    {
        var forbidden = Real.SelectMany(m => m.Value.Except(Allowed.GetValueOrDefault(m.Key) ?? []).Select(to => $"{m.Key} uses {to}"));
        Assert.True(!forbidden.Any(), "Not allowed by the design: " + string.Join(", ", forbidden));
    }

    [Fact]
    public void EachFolder_IsInTheDesign() => Assert.Empty(Real.Keys.Except(Allowed.Keys));

    [Fact]
    public void ThereIsNoCircle() => Assert.Null(ModuleMap.FindCircle(Real));

    private static string ProjectFolder()
    {
        var folder = new DirectoryInfo(AppContext.BaseDirectory);
        while (!File.Exists(Path.Combine(folder.FullName, "TaskFlow.slnx"))) folder = folder.Parent!;
        return Path.Combine(folder.FullName, "TaskFlow");
    }
}
