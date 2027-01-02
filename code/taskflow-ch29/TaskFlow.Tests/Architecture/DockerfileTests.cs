using System.Runtime.CompilerServices;
using System.Text.RegularExpressions;

namespace TaskFlow.Tests.Architecture;

// Book 2, chapter 25: the Dockerfile lists the projects by hand. If one is missing, only "docker build" would notice it.
public partial class DockerfileTests
{
    private static readonly string Root = Path.Combine(ThisFolder(), "..", "..");
    private static readonly string Dockerfile = File.ReadAllText(Path.Combine(Root, "Deploy", "Dockerfile"));

    [Fact]
    public void EachProjectThatIsDelivered_IsInTheDockerfile_WithItsExactVersions()
    {
        var projects = new Queue<string>(["TaskFlow"]);
        var seen = new HashSet<string>();
        while (projects.TryDequeue(out string? project))
        {
            if (!seen.Add(project)) continue;
            Assert.Contains($"COPY {project}/{project}.csproj {project}/packages.lock.json {project}/", Dockerfile);
            Assert.Contains($"COPY {project}/ {project}/", Dockerfile);
            foreach (Match m in Reference().Matches(File.ReadAllText(Path.Combine(Root, project, project + ".csproj")))) projects.Enqueue(m.Groups[1].Value);
        }
        Assert.Equal(4, seen.Count);
    }

    [Fact]
    public void TheImage_DoesNotRunAsAdministrator_AndMayWriteItsData()
    {
        string last = Dockerfile[Dockerfile.LastIndexOf("\nFROM ", StringComparison.Ordinal)..];
        Assert.Contains("\nUSER $APP_UID", last);
        Assert.True(last.IndexOf("chown -R $APP_UID /data", StringComparison.Ordinal) < last.IndexOf("\nVOLUME /data", StringComparison.Ordinal));
        Assert.Contains("--locked-mode", Dockerfile);
    }

    [GeneratedRegex(@"ProjectReference Include=""\.\.[/\\](\S+?)[/\\]")]
    private static partial Regex Reference();

    private static string ThisFolder([CallerFilePath] string here = "") => Path.GetDirectoryName(here)!;
}
