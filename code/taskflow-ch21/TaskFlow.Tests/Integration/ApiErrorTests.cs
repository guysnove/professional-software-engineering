using System.Net;
using System.Text.Json;
using Xunit.Abstractions;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 15: six ways to fail, and one shape for the answer.
[Trait("Req", "NFR-API-2")]
public class ApiErrorTests(TaskFlowFactory factory, ITestOutputHelper output) : IClassFixture<TaskFlowFactory>
{
    [Theory]
    [InlineData("not signed in", HttpStatusCode.Unauthorized)]
    [InlineData("no such task", HttpStatusCode.NotFound)]
    [InlineData("no number", HttpStatusCode.NotFound)]
    [InlineData("no such address", HttpStatusCode.NotFound)]
    [InlineData("invalid task", HttpStatusCode.BadRequest)]
    [InlineData("too many requests", HttpStatusCode.TooManyRequests)]
    public async Task EachError_IsAProblemDocument(string what, HttpStatusCode expected)
    {
        HttpResponseMessage response = await FailAsync(what);
        string body = await response.Content.ReadAsStringAsync();
        output.WriteLine($"{what}: {(int)response.StatusCode} {response.Content.Headers.ContentType?.MediaType ?? "(no body)"}");

        Assert.Equal(expected, response.StatusCode);
        Assert.Equal("application/problem+json", response.Content.Headers.ContentType?.MediaType);
        using var problem = JsonDocument.Parse(body);
        Assert.Equal((int)expected, problem.RootElement.GetProperty("status").GetInt32());
        Assert.False(string.IsNullOrEmpty(problem.RootElement.GetProperty("title").GetString()));
    }

    private async Task<HttpResponseMessage> FailAsync(string what)
    {
        if (what == "not signed in") return await factory.CreateClient().GetAsync("/api/tasks");
        var client = await ApiClient.SignedInAsync(factory);
        switch (what)
        {
            case "no such task": return await client.GetAsync("/api/tasks/999999");
            case "no number": return await client.GetAsync("/api/tasks/seven");
            case "no such address": return await client.GetAsync("/api/horses");
            case "invalid task": return await ApiClient.PostAsync(client, "/api/tasks", new { title = "x", priority = "Huge" });
            default:
                for (int i = 0; i < 20; i++) await client.GetAsync("/api/tasks");
                return await client.GetAsync("/api/tasks");
        }
    }
}
