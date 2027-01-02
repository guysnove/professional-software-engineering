using System.Runtime.CompilerServices;
using System.Text.RegularExpressions;

namespace TaskFlow.Tests.Architecture;

// Book 2, chapter 17: what docs/testing.md promises about the folder Unit.
public class TestRulesTests
{
    [Fact]
    public void UnitTests_NeedNoDatabase_NoServer_AndNoRealClock()
    {
        var problems = Directory.GetFiles(Path.Combine(TestFolder(), "Unit"), "*.cs")
            .Where(f => Regex.IsMatch(File.ReadAllText(f), @"Sqlite|TaskFlowFactory|DateTime(Offset)?\.(Now|UtcNow|Today)|Thread\.Sleep"))
            .Select(Path.GetFileName);
        Assert.Empty(problems);
    }

    private static string TestFolder([CallerFilePath] string here = "") => Path.Combine(Path.GetDirectoryName(here)!, "..");
}
