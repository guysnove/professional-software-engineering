using System.Net;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Mvc.Testing;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 9: written before the edit form was refactored. They say what it does today.
[Trait("Req", "FR-EDIT-1")]
public class EditFormTests : IClassFixture<TaskFlowFactory>
{
    private readonly TaskFlowFactory _factory;

    public EditFormTests(TaskFlowFactory factory) => _factory = factory;

    [Fact]
    public async Task Save_GoesBackToTheTask()
    {
        var (ana, address) = await AnaWithATaskAsync();
        var response = await SaveAsync(ana, address, "Better title", "0");
        Assert.Equal(HttpStatusCode.Redirect, response.StatusCode);
        Assert.Contains("Better title", await ana.GetStringAsync(address));
    }

    [Fact]
    public async Task UnknownProject_ShowsTheFormAgain()
    {
        var (ana, address) = await AnaWithATaskAsync();
        var response = await SaveAsync(ana, address, "Better title", "0", project: "999");
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Contains("Please choose a project from the list.", await response.Content.ReadAsStringAsync());
    }

    [Fact]
    public async Task TwoTabs_TheSecondSaveIsAConflict()
    {
        var (ana, address) = await AnaWithATaskAsync();
        await SaveAsync(ana, address, "From the first tab", "0");

        var second = await SaveAsync(ana, address, "From the second tab", "0");       // it still has version 0

        string html = WebUtility.HtmlDecode(await second.Content.ReadAsStringAsync());
        Assert.Equal(HttpStatusCode.OK, second.StatusCode);
        Assert.Contains("Someone else saved this task", html);
        Assert.Contains("From the first tab", html);                                 // what is saved now
        Assert.Contains("value=\"From the second tab\"", html);                      // what the visitor typed
        Assert.Matches("name=\"Version\"[^>]*value=\"1\"", html);                    // so the next save can win
    }

    private async Task<(HttpClient, string)> AnaWithATaskAsync()
    {
        var ana = _factory.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false });
        await Browser.RegisterAsync(ana, $"ana-{Guid.NewGuid():N}@example.com", "Ana");
        await ana.PostAsync("/tasks/new", new FormUrlEncodedContent(new Dictionary<string, string>
        {
            ["Title"] = "First title",
            ["Priority"] = "Medium",
            ["__RequestVerificationToken"] = await Browser.TokenFromAsync(ana, "/tasks/new"),
        }));
        string list = await ana.GetStringAsync("/tasks?q=first");
        return (ana, Regex.Match(list, "href=\"(/tasks/\\d+)\">First title").Groups[1].Value);
    }

    private static async Task<HttpResponseMessage> SaveAsync(HttpClient client, string address, string title, string version, string project = "") =>
        await client.PostAsync(address + "/edit", new FormUrlEncodedContent(new Dictionary<string, string>
        {
            ["Title"] = title,
            ["Priority"] = "Medium",
            ["Version"] = version,
            ["ProjectId"] = project,
            ["__RequestVerificationToken"] = await Browser.TokenFromAsync(client, address + "/edit"),
        }));
}
