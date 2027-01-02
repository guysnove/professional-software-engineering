using System.Net;
using Microsoft.AspNetCore.Mvc.Testing;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 2: the add form warns about a task that is there already.
[Trait("Req", "FR-DUP-1")]
public class DuplicateWarningTests : IClassFixture<TaskFlowFactory>
{
    private readonly TaskFlowFactory _factory;

    public DuplicateWarningTests(TaskFlowFactory factory) => _factory = factory;

    [Fact]
    public async Task AddingTheSameTitle_WarnsFirst_AndThenLetsTheUserDecide()
    {
        var ana = _factory.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false });
        await Browser.RegisterAsync(ana, $"ana-{Guid.NewGuid():N}@example.com", "Ana");

        Assert.Equal(HttpStatusCode.Redirect, (await AddAsync(ana, "Renew passport")).StatusCode);

        var second = await AddAsync(ana, "  renew   PASSPORT ");
        string html = await second.Content.ReadAsStringAsync();
        Assert.Equal(HttpStatusCode.OK, second.StatusCode);              // the form again, nothing saved
        Assert.Contains("You already have an open task called", html);
        Assert.Contains("name=\"AllowDuplicate\"", html);

        Assert.Equal(HttpStatusCode.Redirect, (await AddAsync(ana, "  renew   PASSPORT ", allow: true)).StatusCode);
    }

    private static async Task<HttpResponseMessage> AddAsync(HttpClient browser, string title, bool allow = false)
    {
        string token = await Browser.TokenFromAsync(browser, "/tasks/new");
        return await browser.PostAsync("/tasks/new", new FormUrlEncodedContent(new Dictionary<string, string>
        {
            ["Title"] = title,
            ["Priority"] = "Medium",
            ["AllowDuplicate"] = allow ? "true" : "false",
            ["__RequestVerificationToken"] = token,
        }));
    }
}
