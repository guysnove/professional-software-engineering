using System.Net;
using Microsoft.AspNetCore.Mvc.Testing;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 3: the search box on the task list.
[Trait("Req", "FR-FIND-1")]
public class SearchTests : IClassFixture<TaskFlowFactory>
{
    private readonly TaskFlowFactory _factory;

    public SearchTests(TaskFlowFactory factory) => _factory = factory;

    [Fact]
    public async Task Search_ShowsOnlyMatchingTasks()
    {
        var ana = _factory.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false });
        await Browser.RegisterAsync(ana, $"ana-{Guid.NewGuid():N}@example.com", "Ana");
        await AddAsync(ana, "Fix login bug");
        await AddAsync(ana, "Plan the budget");
        await ana.GetAsync("/tasks");              // this page shows (and uses up) the message 'Added "Plan the budget"'

        string html = await ana.GetStringAsync("/tasks?q=login");

        Assert.Contains("Fix login bug", html);
        Assert.DoesNotContain("Plan the budget", html);
        Assert.Contains("No tasks match", await ana.GetStringAsync("/tasks?q=holiday"));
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
