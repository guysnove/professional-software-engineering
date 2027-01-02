using System.Diagnostics.Metrics;
using System.Net;
using System.Runtime.CompilerServices;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using TaskFlow.Measuring;
using TaskFlow.Models;
using TaskFlow.Services;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 29: what TaskFlow says about itself. If somebody removes a number, a test fails, and not the alarm at night.
public sealed class MonitoringTests : IDisposable
{
    private const string Key = "only-for-the-tests";
    private readonly Watched _app = new();

    public void Dispose() => _app.Dispose();

    [Fact, Trait("Req", "NFR-OPS-3")]
    public async Task FinishingATask_IsCounted_AndEachRequestTellsItsQueries()
    {
        var (ana, _) = await _app.NewUserAsync();
        using var notebook = new Notebook(_app.Services.GetRequiredService<IMeterFactory>());
        int id = await _app.ReadAsync(async db =>
        {
            int user = await db.Users.Select(u => u.Id).MaxAsync();
            var task = new TaskItem { Title = "Call the bank", UserId = user };
            db.Tasks.Add(task);
            await db.SaveChangesAsync();
            return task.Id;
        });

        string token = await Browser.TokenFromAsync(ana, "/tasks");
        var response = await ana.PostAsync($"/tasks/{id}/done", new FormUrlEncodedContent([new("__RequestVerificationToken", token)]));

        Assert.Equal(HttpStatusCode.Redirect, response.StatusCode);
        Assert.Equal(1, notebook.Lines.Count(l => l == "taskflow.tasks.completed 1"));
        Assert.Contains(notebook.Lines, l => l.StartsWith("taskflow.request.queries ", StringComparison.Ordinal));
    }

    [Theory, Trait("Req", "NFR-OPS-2")]
    [InlineData(null)]
    [InlineData("wrong")]
    public async Task TheDetails_DoNotExist_WithoutTheKey(string? key)
    {
        var response = await DetailsAsync(key);
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    [Fact, Trait("Req", "NFR-OPS-2")]
    public async Task AGivenUpEmail_IsInTheDetails_ButTaskFlowIsStillHealthy()
    {
        Assert.Contains("\"status\":\"Healthy\"", await (await DetailsAsync(Key)).Content.ReadAsStringAsync());
        await GiveUpOneAsync();

        string details = await (await DetailsAsync(Key)).Content.ReadAsStringAsync();
        Assert.StartsWith("{\"status\":\"Degraded\"", details);
        Assert.Contains("1 given up in the last 24 hours", details);
        Assert.Equal("Healthy", await _app.CreateClient().GetStringAsync("/health"));         // otherwise, a restart would be tried, and that repairs no mail server
    }

    [Fact, Trait("Req", "FR-ACC-4")]
    public async Task TheAdministrator_SeesTheReason_AndTriesAgain()
    {
        var options = new WebApplicationFactoryClientOptions { AllowAutoRedirect = false };
        HttpClient ana = _app.CreateClient(options), ben = _app.CreateClient(options);
        await Browser.RegisterAsync(ana, "ana@example.com", "Ana");                          // the first one is the administrator
        await Browser.RegisterAsync(ben, "ben@example.com", "Ben");
        await GiveUpOneAsync();

        Assert.Equal(HttpStatusCode.Redirect, (await ben.GetAsync("/admin/emails")).StatusCode);
        string page = await ana.GetStringAsync("/admin/emails");
        Assert.Contains("Connection refused", page);
        Assert.DoesNotContain("cleo@example.com", page);                                     // not needed for the repair

        string token = await Browser.TokenFromAsync(ana, "/admin/emails");
        await ana.PostAsync("/admin/emails/again", new FormUrlEncodedContent([new("__RequestVerificationToken", token)]));
        await Eventually.TrueAsync(() => _app.ReadAsync(db => db.WaitingEmails.AllAsync(e => e.SentAt != null)));
    }

    [Fact]
    public async Task EachNumber_IsExplained_AndEachAlarmHasInstructions()
    {
        string folder = Path.Combine(Path.GetDirectoryName(Here())!, "..", "..");
        string code = await File.ReadAllTextAsync(Path.Combine(folder, "TaskFlow.Application", "Measuring", "TaskFlowNumbers.cs"));
        string page = await File.ReadAllTextAsync(Path.Combine(folder, "docs", "operations.md"));
        var names = Regex.Matches(code, "\"(taskflow\\.[a-z.]+)\"").Select(m => m.Groups[1].Value).ToList();
        Assert.Equal(4, names.Count);
        Assert.DoesNotContain(names, n => !page.Contains($"`{n}`", StringComparison.Ordinal));

        var alarms = Regex.Matches(page, @"^\| (A-\d) \|", RegexOptions.Multiline).Select(m => m.Groups[1].Value).ToList();
        Assert.NotEmpty(alarms);
        Assert.DoesNotContain(alarms, a => !page.Contains($"\n### {a}", StringComparison.Ordinal));
    }

    private Task<HttpResponseMessage> DetailsAsync(string? key)
    {
        var request = new HttpRequestMessage(HttpMethod.Get, "/health/details");
        if (key is not null) request.Headers.Add("X-Monitoring-Key", key);
        return _app.CreateClient().SendAsync(request);
    }

    private Task<int> GiveUpOneAsync() => _app.ReadAsync(db =>
    {
        db.WaitingEmails.Add(new WaitingEmail
        {
            Key = "due-1",
            Address = "cleo@example.com",
            Subject = "TaskFlow",
            Body = "...",
            Attempts = 8,
            CreatedAt = DateTime.UtcNow.AddHours(-2),
            NextTryAt = DateTime.UtcNow,
            GivenUpAt = DateTime.UtcNow.AddHours(-1),
            LastError = "Failure sending mail. <- Connection refused",
        });
        return db.SaveChangesAsync();
    });

    private static string Here([CallerFilePath] string here = "") => here;

    private sealed class Watched : TaskFlowFactory
    {
        protected override void ConfigureWebHost(IWebHostBuilder builder)
        {
            base.ConfigureWebHost(builder);
            builder.UseSetting("Monitoring:Key", Key);
        }
    }
}
