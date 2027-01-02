using System.Reflection;
using System.Runtime.CompilerServices;
using System.Text.Json;
using TaskFlow.Settings;
using TaskFlow.Tests.Integration;

namespace TaskFlow.Tests.Architecture;

// Book 2, chapter 23: no test can tell whether a sentence is true. But whether something is missing, it can.
public class DocumentTests(TaskFlowFactory factory) : IClassFixture<TaskFlowFactory>
{
    [Theory]
    [InlineData(typeof(TaskFlowOptions), TaskFlowOptions.Section)]
    [InlineData(typeof(EmailOptions), EmailOptions.Section)]
    public async Task EachSetting_IsOnThePageAboutSettings(Type options, string section)
    {
        string page = await File.ReadAllTextAsync(Path.Combine(ThisFolder(), "..", "..", "docs", "settings.md"));
        var missing = options.GetProperties(BindingFlags.Public | BindingFlags.Instance).Where(p => p.CanWrite)
            .Select(p => $"`{section}:{p.Name}`").Where(name => !page.Contains(name, StringComparison.Ordinal));
        Assert.Empty(missing);
    }

    [Fact]
    public async Task EachAddressOfTheApi_SaysWhatItDoes()
    {
        using var document = JsonDocument.Parse(await factory.CreateClient().GetStringAsync("/openapi/v1.json"));
        var silent = document.RootElement.GetProperty("paths").EnumerateObject().Where(p => p.Name.StartsWith("/api/", StringComparison.Ordinal))
            .SelectMany(p => p.Value.EnumerateObject().Where(m => !m.Value.TryGetProperty("summary", out _)).Select(m => $"{m.Name} {p.Name}"));
        Assert.Empty(silent);
    }

    private static string ThisFolder([CallerFilePath] string here = "") => Path.GetDirectoryName(here)!;
}
