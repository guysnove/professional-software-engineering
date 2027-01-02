using System.Runtime.CompilerServices;
using System.Text.RegularExpressions;

namespace TaskFlow.Tests.Architecture;

// Book 2, chapter 20: a small net. It does not replace the secret scanning of GitHub.
[Trait("Category", "Security"), Trait("Req", "NFR-SEC-6")]
public partial class NoSecretsTests
{
    [Fact]
    public void TheSettings_ContainNoSecrets()
    {
        var found = Directory.GetFiles(Path.Combine(ThisFolder(), "..", "..", "TaskFlow"), "appsettings*.json")
            .SelectMany(file => Secret().Matches(File.ReadAllText(file)).Select(m => $"{Path.GetFileName(file)}: {m.Groups[1].Value}"));
        Assert.Empty(found);
    }

    // A name that sounds like a secret, with a value: "Password": "..."
    [GeneratedRegex("\"([^\"]*(?:password|secret|apikey|token)[^\"]*)\"\\s*:\\s*\"[^\"]+\"", RegexOptions.IgnoreCase)]
    private static partial Regex Secret();

    private static string ThisFolder([CallerFilePath] string here = "") => Path.GetDirectoryName(here)!;
}
