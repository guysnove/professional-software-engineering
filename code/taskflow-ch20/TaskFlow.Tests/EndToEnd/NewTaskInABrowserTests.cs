using Microsoft.AspNetCore.Hosting;
using Microsoft.EntityFrameworkCore;
using Microsoft.Playwright;
using TaskFlow.Tests.Integration;

namespace TaskFlow.Tests.EndToEnd;

// Book 2, chapter 18: the most important journey, with a real browser and a real web server.
//   dotnet test --filter "Category=E2E"
// The browser: “playwright.ps1 install chromium” loads one, or set TASKFLOW_BROWSER to the path of a Chromium.
[Trait("Category", "E2E"), Trait("Req", "FR-TASK-1")]
[System.Diagnostics.CodeAnalysis.SuppressMessage("Design", "CA1001", Justification = "xUnit calls DisposeAsync of IAsyncLifetime.")]
public sealed class NewTaskInABrowserTests : IAsyncLifetime
{
    private readonly WorkflowFactory _app = new();                 // disposed in DisposeAsync
    private IPlaywright _playwright = null!;
    private IBrowser _browser = null!;

    public async Task InitializeAsync()
    {
        _app.UseKestrel(0);                                        // a real server, on any free port
        _app.StartServer();
        _playwright = await Playwright.CreateAsync();
        _browser = await _playwright.Chromium.LaunchAsync(new() { ExecutablePath = Environment.GetEnvironmentVariable("TASKFLOW_BROWSER") });
    }

    public async Task DisposeAsync()
    {
        await _browser.DisposeAsync();
        _playwright.Dispose();
        await _app.DisposeAsync();
    }

    [Fact]
    public async Task Dana_Registers_AndAddsATask()
    {
        var page = await _browser.NewPageAsync(new() { BaseURL = _app.ClientOptions.BaseAddress.ToString() });
        var missing = new List<string>();                          // styles or scripts that did not arrive
        page.Response += (_, r) => { if (r.Status >= 400) missing.Add($"{r.Status} {r.Url}"); };

        await page.GotoAsync("/account/register");
        await page.GetByLabel("Email").FillAsync("dana@example.com");
        await page.GetByLabel("Your name").FillAsync("Dana");
        await page.GetByLabel("Password", new() { Exact = true }).FillAsync("long-enough-1");
        await page.GetByLabel("Password again").FillAsync("long-enough-1");
        await page.GetByRole(AriaRole.Button, new() { Name = "Create account" }).ClickAsync();

        await page.GotoAsync("/tasks/new");
        await page.GetByLabel("Title").FillAsync("Book the room");
        await page.GetByLabel("Priority").SelectOptionAsync("High");
        await page.GetByLabel("Due date").FillAsync("2026-12-04");
        await page.GetByRole(AriaRole.Button, new() { Name = "Add task" }).ClickAsync();

        // These checks wait, for five seconds at most, until the page is there.
        await Assertions.Expect(page.GetByRole(AriaRole.Link, new() { Name = "Book the room" })).ToBeVisibleAsync();
        Assert.Empty(missing);
        await page.ScreenshotAsync(new() { Path = "new-task.png", FullPage = true });
        Assert.Equal(new DateOnly(2026, 12, 4), (await _app.ReadAsync(db => db.Tasks.SingleAsync())).Due);
    }
}
