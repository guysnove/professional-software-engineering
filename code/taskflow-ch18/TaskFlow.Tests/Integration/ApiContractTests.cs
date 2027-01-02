using System.Runtime.CompilerServices;
using System.Text.Json;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 15: the promise to other programs, as a file that a person has read and approved.
// If it changes on purpose: compare Api.received.txt with Api.approved.txt. Only new lines are harmless.
[Trait("Req", "NFR-API-1")]
public class ApiContractTests : IClassFixture<TaskFlowFactory>
{
    private readonly TaskFlowFactory _factory;

    public ApiContractTests(TaskFlowFactory factory) => _factory = factory;

    [Fact]
    public async Task ThePromise_IsStillTheApprovedOne()
    {
        string now = Describe(await _factory.CreateClient().GetStringAsync("/openapi/v1.json"));
        string folder = Folder(), approved = Path.Combine(folder, "Api.approved.txt"), received = Path.Combine(folder, "Api.received.txt");
        string before = File.Exists(approved) ? await File.ReadAllTextAsync(approved) : "";
        if (now != before) await File.WriteAllTextAsync(received, now);
        else File.Delete(received);
        Assert.True(now == before, "The API has changed. Compare Api.approved.txt with Api.received.txt.");
    }

    // One line for each address, parameter, answer and field.
    private static string Describe(string json)
    {
        using var document = JsonDocument.Parse(json);
        var lines = new List<string>();
        foreach (var path in document.RootElement.GetProperty("paths").EnumerateObject().Where(p => p.Name.StartsWith("/api/", StringComparison.Ordinal)))
        {
            foreach (var method in path.Value.EnumerateObject())
            {
                string address = $"{method.Name.ToUpperInvariant()} {path.Name}";
                if (method.Value.TryGetProperty("parameters", out var parameters))
                {
                    foreach (var p in parameters.EnumerateArray()) lines.Add($"{address}  takes {p.GetProperty("name")} ({p.GetProperty("in")})");
                }
                foreach (var answer in method.Value.GetProperty("responses").EnumerateObject()) lines.Add($"{address}  answers {answer.Name}");
            }
        }
        foreach (var type in document.RootElement.GetProperty("components").GetProperty("schemas").EnumerateObject())
        {
            if (!type.Value.TryGetProperty("properties", out var fields)) continue;
            foreach (var field in fields.EnumerateObject()) lines.Add($"{type.Name} has {field.Name}: {TypeOf(field.Value)}");
        }
        return string.Join('\n', lines) + '\n';
    }

    private static string TypeOf(JsonElement field)
    {
        string type = !field.TryGetProperty("type", out var t) ? "object"
            : t.ValueKind == JsonValueKind.Array ? string.Join(" or ", t.EnumerateArray().Select(x => x.GetString()).Order())
            : t.GetString()!;
        return field.TryGetProperty("format", out var format) ? $"{type}, {format}" : type;
    }

    private static string Folder([CallerFilePath] string path = "") => Path.GetDirectoryName(path)!;
}
