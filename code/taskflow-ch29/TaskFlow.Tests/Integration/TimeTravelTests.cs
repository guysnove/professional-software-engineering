using System.Net.Http.Json;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Time.Testing;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 13: everything is real, except the clock.
[Trait("Req", "FR-DUE-1")]
public class TimeTravelTests
{
    [Fact]
    public async Task ATaskBecomesOverdue_WhenTheDaysPass()
    {
        var clock = new FakeTimeProvider(new DateTimeOffset(2026, 11, 19, 9, 0, 0, TimeSpan.Zero));
        using var factory = new TaskFlowFactory();
        using var app = factory.WithWebHostBuilder(b => b.ConfigureTestServices(s => s.AddSingleton<TimeProvider>(clock)));   // the last one wins
        await Browser.RegisterAsync(app.CreateClient(), "first@example.com", "First");          // gets the sample tasks
        var ana = app.CreateClient();
        await Browser.RegisterAsync(ana, "ana@example.com", "Ana");

        var request = new HttpRequestMessage(HttpMethod.Post, "/api/tasks") { Content = JsonContent.Create(new { title = "Send invoice", priority = "High", due = "2026-11-20" }) };
        request.Headers.Add("X-CSRF-TOKEN", await Browser.TokenFromAsync(ana, "/tasks/quick"));
        (await ana.SendAsync(request)).EnsureSuccessStatusCode();
        Assert.Contains("No overdue tasks", await ana.GetStringAsync("/tasks"));

        clock.Advance(TimeSpan.FromDays(2));

        Assert.Contains("1 overdue task", await ana.GetStringAsync("/tasks"));
    }
}
