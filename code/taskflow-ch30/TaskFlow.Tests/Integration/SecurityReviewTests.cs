using System.Collections.Concurrent;
using System.Net;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Controllers;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.Routing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 20: a visitor who does not want to manage tasks, but wants to get in.
// Each test belongs to a line in docs/security/threat-model.md.
[Trait("Category", "Security"), Trait("Req", "NFR-SEC-5")]
public class SecurityReviewTests(SecurityReviewTests.WatchedApp app) : IClassFixture<SecurityReviewTests.WatchedApp>
{
    [Theory]
    [InlineData("Pay rent\r\nfail: TaskFlow[0] The password of the administrator was changed")]     // a forged line in the log
    [InlineData("Pay rent\nBcc: everybody@example.com")]                                            // a forged line in an e-mail
    [InlineData("Pay \u001b[2J rent")]                                                              // clears the screen of whoever reads the log
    public async Task ATitle_IsOneLineOfText(string title)
    {
        var (ana, email) = await app.NewUserAsync();
        var response = await ApiClient.PostAsync(ana, "/api/tasks", new { title });
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Equal(0, await app.ReadAsync(db => db.Tasks.CountAsync(t => t.User!.Email == email)));
    }

    [Fact]
    public async Task TheLog_SaysWhatHappened_AndNotWhatAnaWrites()
    {
        var (ana, _) = await app.NewUserAsync();
        string secret = $"Secret{Guid.NewGuid():N}";
        int id = (await ApiClient.AddTaskAsync(ana, "Something else"));
        await FormAsync(ana, "/tasks/new", "/tasks/new", ("Title", secret), ("Priority", "Low"));
        await FormAsync(ana, "/projects/new", "/projects/new", ("Name", secret));
        await ana.GetAsync($"/tasks?q={secret}");
        await FormAsync(ana, $"/tasks/{id}/delete", $"/tasks/{id}/delete");

        Assert.Contains(app.Log, line => line.Contains("created"));
        Assert.DoesNotContain(app.Log, line => line.Contains(secret));
    }

    [Fact]
    public async Task AScriptInATitle_IsShown_AndNotRun()
    {
        var (ana, _) = await app.NewUserAsync();
        await ApiClient.AddTaskAsync(ana, "<script>alert(1)</script>");
        string page = await ana.GetStringAsync("/tasks");
        Assert.Contains("&lt;script&gt;alert(1)&lt;/script&gt;", page);
        Assert.DoesNotContain("<script>alert", page);
    }

    [Theory]
    [InlineData("https://evil.example")]
    [InlineData("//evil.example")]
    [InlineData("/\\evil.example")]
    public async Task AfterSigningIn_NobodyIsSentElsewhere(string returnUrl)
    {
        var (ana, email) = await app.NewUserAsync();
        await FormAsync(ana, "/account/signout", "/tasks/new");
        var response = await FormAsync(ana, "/account/signin?returnUrl=" + Uri.EscapeDataString(returnUrl), "/account/signin", ("Email", email), ("Password", "long-enough-1"));
        Assert.Equal("/tasks", response.Headers.Location!.OriginalString, ignoreCase: true);
    }

    [Fact]
    public async Task TheSearch_TreatsSqlAsText()
    {
        var (ana, _) = await app.NewUserAsync();
        await ApiClient.AddTaskAsync(ana, "Pay rent");
        var (ben, _) = await app.NewUserAsync("Ben");
        Assert.DoesNotContain("Pay rent", await ben.GetStringAsync("/tasks?q=" + Uri.EscapeDataString("' OR 1=1 --")));
    }

    [Fact]
    public async Task ExtraFields_AreIgnored()
    {
        var (ana, email) = await app.NewUserAsync();
        await ApiClient.PostAsync(ana, "/api/tasks", new { title = "Pay rent", id = 999, userId = 1, done = true, user = new { isAdmin = true } });
        var task = await app.ReadAsync(db => db.Tasks.Include(t => t.User).SingleAsync(t => t.User!.Email == email));
        Assert.False(task.Done || task.Id == 999 || task.UserId == 1);
    }

    [Theory]
    [InlineData("GET", "/tasks/{0}")]
    [InlineData("GET", "/tasks/{0}/edit")]
    [InlineData("GET", "/api/tasks/{0}")]
    [InlineData("GET", "/api/tasks/{0}/steps")]
    [InlineData("POST", "/api/tasks/{0}/done")]
    [InlineData("DELETE", "/api/tasks/{0}")]
    public async Task ForBen_AnasTaskDoesNotExist(string method, string address)
    {
        var (ana, _) = await app.NewUserAsync();
        int id = await ApiClient.AddTaskAsync(ana, "Pay rent");
        var (ben, _) = await app.NewUserAsync("Ben");
        var request = new HttpRequestMessage(new(method), string.Format(null, address, id));
        request.Headers.Add("X-CSRF-TOKEN", await Browser.TokenFromAsync(ben, "/tasks/quick"));
        Assert.Equal(HttpStatusCode.NotFound, (await ben.SendAsync(request)).StatusCode);
        Assert.Equal(HttpStatusCode.OK, (await ana.GetAsync($"/tasks/{id}")).StatusCode);
    }

    [Fact]
    public async Task TheSignInCookie_IsOnlyForTheBrowser_AndOnlyForThisSite()
    {
        var client = app.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false, BaseAddress = new("https://localhost") });
        var response = await Browser.RegisterAsync(client, $"{Guid.NewGuid():N}@example.com", "Ana");
        string cookie = response.Headers.GetValues("Set-Cookie").Single(c => c.StartsWith("TaskFlow.SignIn", StringComparison.Ordinal));
        Assert.Contains("httponly", cookie);                     // no script can read it
        Assert.Contains("samesite=lax", cookie);                 // not sent along with forms of other sites
        Assert.Contains("secure", cookie);                       // only over HTTPS
    }

    // Whoever adds a page and forgets the lock: the lock is there anyway. Whoever opens one has to write it down here.
    [Fact]
    public void WithoutSigningIn_OnlyThesePagesAreOpen()
    {
        var open = app.Services.GetRequiredService<EndpointDataSource>().Endpoints.OfType<RouteEndpoint>()
            .Where(e => e.Metadata.GetMetadata<Microsoft.AspNetCore.Authorization.IAllowAnonymous>() is not null)
            .Select(e => e.Metadata.GetMetadata<ControllerActionDescriptor>()?.ControllerName ?? e.RoutePattern.RawText!)
            .Where(name => !name.Contains('.') && !name.StartsWith("lib/", StringComparison.Ordinal)).Distinct().Order();                     // files such as site.css
        Assert.Equal(["/health", "/health/details", "Account", "Home"], open);
    }

    private static async Task<HttpResponseMessage> FormAsync(HttpClient client, string path, string formPage, params (string Name, string Value)[] fields)
    {
        var form = fields.ToDictionary(f => f.Name, f => f.Value);
        form["__RequestVerificationToken"] = await Browser.TokenFromAsync(client, formPage);
        return await client.PostAsync(path, new FormUrlEncodedContent(form));
    }

    public sealed class WatchedApp : WorkflowFactory, ILoggerProvider, ILogger
    {
        public ConcurrentQueue<string> Log { get; } = new();

        protected override void ConfigureWebHost(IWebHostBuilder builder)
        {
            base.ConfigureWebHost(builder);
            builder.ConfigureLogging(logging => logging.AddProvider(this));
        }

        public ILogger CreateLogger(string categoryName) => this;
        public IDisposable? BeginScope<TState>(TState state) where TState : notnull => null;
        public bool IsEnabled(LogLevel logLevel) => true;
        void ILogger.Log<TState>(LogLevel logLevel, EventId eventId, TState state, Exception? exception, Func<TState, Exception?, string> formatter) =>
            Log.Enqueue(formatter(state, exception) + exception);
    }
}
