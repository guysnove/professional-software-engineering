using System.Xml.Linq;

namespace TaskFlow.Tests.Architecture;

// Book 2, chapter 12: the compiler forbids circles between projects. These tests forbid the other wrong arrows.
public class LayerRulesTests
{
    [Theory]
    [InlineData("TaskFlow.Domain", "")]
    [InlineData("TaskFlow.Application", "TaskFlow.Domain")]
    [InlineData("TaskFlow.Infrastructure", "TaskFlow.Application")]
    [InlineData("TaskFlow", "TaskFlow.Application, TaskFlow.Infrastructure")]
    public void EachProject_Uses(string project, string expected) =>
        Assert.Equal(expected, string.Join(", ", Solution.Entries(project, "ProjectReference").Select(r => Path.GetFileNameWithoutExtension(r.Replace('\\', '/')))));

    [Fact]
    public void TheDomain_NeedsNoPackages() => Assert.Empty(Solution.Entries("TaskFlow.Domain", "PackageReference"));

    [Fact]
    public void TheApplication_KnowsNoDatabaseAndNoWeb()
    {
        Assert.DoesNotContain(Solution.Entries("TaskFlow.Application", "PackageReference"), p => p.Contains("EntityFramework", StringComparison.Ordinal));
        Assert.Empty(Solution.Entries("TaskFlow.Application", "FrameworkReference"));
    }
}

public static class Solution
{
    public static readonly string[] Projects = ["TaskFlow.Domain", "TaskFlow.Application", "TaskFlow.Infrastructure", "TaskFlow"];

    public static string Folder(string project) => Path.Combine(Root(), project);

    public static List<string> Entries(string project, string kind) =>
        [.. XDocument.Load(Path.Combine(Folder(project), project + ".csproj")).Descendants(kind).Select(e => e.Attribute("Include")!.Value)];

    private static string Root()
    {
        var folder = new DirectoryInfo(AppContext.BaseDirectory);
        while (!File.Exists(Path.Combine(folder.FullName, "TaskFlow.slnx"))) folder = folder.Parent!;
        return folder.FullName;
    }
}
