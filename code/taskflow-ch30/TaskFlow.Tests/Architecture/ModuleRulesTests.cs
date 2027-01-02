namespace TaskFlow.Tests.Architecture;

// The design from docs/design/modules.md, as a test. Change both together.
public class ModuleRulesTests
{
    private static readonly Dictionary<string, string[]> Allowed = new()
    {
        // The web: turns requests into calls, and results into pages. It never touches Data.
        ["Controllers"] = ["Common", "Models", "Notifications", "Services", "Settings", "UseCases"],
        ["Api"] = ["Common", "Models", "Notifications", "Services", "Settings", "UseCases"],
        ["ViewComponents"] = ["Common", "Models", "Notifications", "Services", "Settings"],
        ["Security"] = ["Services"],
        ["TagHelpers"] = [],
        ["Middleware"] = ["Measuring"],
        ["Monitoring"] = ["Measuring", "Notifications"],                           // chapter 29
        // The application. It may not use Data any more: the arrow has been turned around in chapter 12.
        ["UseCases"] = ["Common", "Measuring", "Models", "Notifications", "Services", "Settings"],
        ["Notifications"] = ["Common", "Models", "Services", "Settings"],
        ["Services"] = ["Common", "Models", "Settings"],
        ["Settings"] = [],
        ["Measuring"] = [],                                                        // chapter 29: what TaskFlow counts about itself
        // The infrastructure: Data uses the ports that it implements.
        ["Data"] = ["Common", "Measuring", "Models", "Notifications", "Services"],
        ["Outbox"] = ["Data", "Measuring", "Models", "Notifications", "Settings"],              // chapter 28: reads the waiting e-mails, and sends them
        ["Caching"] = ["Models", "Services", "Settings"],                          // chapter 27: it wraps a port, and knows no database
        // The domain
        ["Models"] = ["Common"],
        ["Common"] = [],
    };

    private static readonly SortedDictionary<string, SortedSet<string>> Real = ModuleMap.Read([.. Solution.Projects.Select(Solution.Folder)]);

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
}
