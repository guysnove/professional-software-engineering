using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 8: a task can come in through two doors, the form and the API. The rules are the same.
[Trait("Req", "FR-TASK-3")]
[Trait("Req", "FR-TASK-4")]
public class NewTaskDoorsTests : IClassFixture<TaskFlowFactory>
{
    private readonly TaskFlowFactory _factory;

    public NewTaskDoorsTests(TaskFlowFactory factory) => _factory = factory;

    [Theory]
    [InlineData("2020-01-15")]
    [InlineData("2062-11-18")]
    public async Task TheForm_RefusesABadDate(string due)
    {
        var ana = await AnaAsync();
        var response = await ana.PostAsync("/tasks/new", new FormUrlEncodedContent(new Dictionary<string, string>
        {
            ["Title"] = "Bad date",
            ["Priority"] = "Medium",
            ["Due"] = due,
            ["__RequestVerificationToken"] = await Browser.TokenFromAsync(ana, "/tasks/new"),
        }));
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);          // the form again, and not a redirect
    }

    [Theory]
    [InlineData("2020-01-15")]
    [InlineData("2062-11-18")]
    public async Task TheApi_RefusesABadDate(string due)
    {
        var ana = await AnaAsync();
        var request = new HttpRequestMessage(HttpMethod.Post, "/api/tasks") { Content = JsonContent.Create(new { title = "Bad date", priority = "Medium", due }) };
        request.Headers.Add("X-CSRF-TOKEN", await Browser.TokenFromAsync(ana, "/tasks/quick"));
        Assert.Equal(HttpStatusCode.BadRequest, (await ana.SendAsync(request)).StatusCode);
    }

    private async Task<HttpClient> AnaAsync()
    {
        var client = _factory.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false });
        await Browser.RegisterAsync(client, $"ana-{Guid.NewGuid():N}@example.com", "Ana");
        return client;
    }
}
