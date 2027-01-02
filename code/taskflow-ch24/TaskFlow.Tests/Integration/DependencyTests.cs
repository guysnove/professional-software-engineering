using System.Globalization;
using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 4: tasks that wait for other tasks, through real requests.
[Trait("Req", "FR-DEP-1")]
public class DependencyTests : IClassFixture<TaskFlowFactory>
{
    private readonly TaskFlowFactory _factory;

    public DependencyTests(TaskFlowFactory factory) => _factory = factory;

    [Fact]
    public async Task ALoop_IsRefused_AndShown()
    {
        var ana = await UserAsync("ana");
        int build = await TaskAsync(ana, "Build"), test = await TaskAsync(ana, "Test"), deploy = await TaskAsync(ana, "Deploy");
        await WaitsForAsync(ana, test, build);
        await WaitsForAsync(ana, deploy, test);
        Assert.Contains("Waiting for 1 of 1.", await PageAsync(ana, deploy));

        await WaitsForAsync(ana, build, deploy);

        string page = await PageAsync(ana, build);
        Assert.Contains("That would create a loop where nothing can start: Deploy → Build → Test → Deploy", page);
        Assert.Contains("This task can start any time.", page);              // nothing was saved
    }

    [Fact]
    public async Task Ben_CannotUse_AnasTask()
    {
        var ana = await UserAsync("ana");
        var ben = await UserAsync("ben");
        int anas = await TaskAsync(ana, "Private"), bens = await TaskAsync(ben, "Mine");

        Assert.Equal(HttpStatusCode.NotFound, (await WaitsForAsync(ben, bens, anas)).StatusCode);
    }

    private async Task<HttpClient> UserAsync(string name)
    {
        var client = _factory.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false });
        await Browser.RegisterAsync(client, $"{name}-{Guid.NewGuid():N}@example.com", name);
        return client;
    }

    private static async Task<int> TaskAsync(HttpClient client, string title)
    {
        var request = new HttpRequestMessage(HttpMethod.Post, "/api/tasks") { Content = JsonContent.Create(new { title, priority = "Medium" }) };
        request.Headers.Add("X-CSRF-TOKEN", await Browser.TokenFromAsync(client, "/tasks/quick"));
        var response = await client.SendAsync(request);
        return (await response.Content.ReadFromJsonAsync<Created>())!.Id;
    }
    private sealed record Created(int Id);

    private static async Task<HttpResponseMessage> WaitsForAsync(HttpClient client, int task, int blocker) =>
        await client.PostAsync($"/tasks/{task}/dependencies", new FormUrlEncodedContent(new Dictionary<string, string>
        {
            ["blockerId"] = blocker.ToString(CultureInfo.InvariantCulture),
            ["__RequestVerificationToken"] = await Browser.TokenFromAsync(client, $"/tasks/{task}"),
        }));

    // The text that a person reads. In the HTML itself, the arrow is written as &#x2192;
    private static async Task<string> PageAsync(HttpClient client, int task) =>
        WebUtility.HtmlDecode(await client.GetStringAsync($"/tasks/{task}"));
}
