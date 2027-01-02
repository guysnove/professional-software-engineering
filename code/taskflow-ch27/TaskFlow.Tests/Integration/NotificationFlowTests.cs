using System.Globalization;
using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;
using TaskFlow.Notifications;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 10: notifications from the first click to the page, and to the e-mail.
public class NotificationFlowTests : IClassFixture<TaskFlowFactory>
{
    private readonly TaskFlowFactory _factory;

    public NotificationFlowTests(TaskFlowFactory factory) => _factory = factory;

    [Theory, Trait("Req", "FR-NOTE-5")]
    [InlineData(true)]                                             // the page
    [InlineData(false)]                                            // the API
    public async Task FinishingATask_SaysWhatCanStartNow(bool throughThePage)
    {
        var ana = await AnaAsync();
        int logo = await TaskAsync(ana, "Order logo"), text = await TaskAsync(ana, "Write text"), print = await TaskAsync(ana, "Print flyers");
        await PostAsync(ana, $"/tasks/{print}/dependencies", $"/tasks/{print}", ("blockerId", logo));
        await PostAsync(ana, $"/tasks/{print}/dependencies", $"/tasks/{print}", ("blockerId", text));

        await DoneAsync(ana, logo, throughThePage);
        Assert.Contains("There is no news.", await NewsAsync(ana));          // it still waits for the text

        await DoneAsync(ana, text, throughThePage);
        string news = await NewsAsync(ana);
        Assert.Contains("Ready to start: Print flyers (“Write text” is done)", news);
        Assert.Contains("Notifications (1)", news);
    }

    [Fact, Trait("Req", "FR-NOTE-3")]
    public async Task MarkAllAsRead_RemovesTheNumber_OnlyForAna()
    {
        var ana = await AnaAsync();
        var ben = await AnaAsync("ben");
        await TaskAsync(ana, "Call supplier", DateTime.Today.AddDays(1));
        await TaskAsync(ben, "Bens task", DateTime.Today.AddDays(1));
        await RemindAsync();
        Assert.Contains("Due tomorrow: Call supplier", await NewsAsync(ana));
        Assert.DoesNotContain("Bens task", await NewsAsync(ana));

        await PostAsync(ana, "/notifications/read", "/notifications");
        Assert.DoesNotContain("Notifications (1)", await NewsAsync(ana));
        Assert.Contains("Notifications (1)", await NewsAsync(ben));
    }

    [Fact, Trait("Req", "FR-NOTE-4")]
    public async Task WhoChoosesEmail_GetsOne()
    {
        var ana = await AnaAsync("email-fan");
        await PostAsync(ana, "/notifications/email", "/notifications", ("byEmail", "true"));
        int task = await TaskAsync(ana, "Send offer", DateTime.Today);
        await RemindAsync();

        // The e-mail is sent in the background. So we ask again and again, for five seconds at most.
        string mail = await Eventually.GetAsync(() => MailTo("email-fan"));
        Assert.Contains("Subject: TaskFlow: Due today: Send offer", mail);
        Assert.Contains($"/tasks/{task}", mail);
    }

    private string? MailTo(string name)
    {
        try
        {
            return new DirectoryInfo(_factory.MailFolder).GetFiles("*.eml").Select(f => File.ReadAllText(f.FullName)).SingleOrDefault(m => m.Contains(name));
        }
        catch (IOException) { return null; }                 // no folder yet, or the file is being written
    }

    private async Task RemindAsync()
    {
        using var scope = _factory.Services.CreateScope();
        await scope.ServiceProvider.GetRequiredService<DueReminders>().RunAsync();
    }

    private async Task<HttpClient> AnaAsync(string name = "ana")
    {
        var client = _factory.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false });
        await Browser.RegisterAsync(client, $"{name}-{Guid.NewGuid():N}@example.com", name);
        return client;
    }

    private static async Task<int> TaskAsync(HttpClient client, string title, DateTime? due = null)
    {
        string? day = due?.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
        var response = await ApiAsync(client, "/api/tasks", JsonContent.Create(new { title, priority = "Medium", due = day }));
        return (await response.Content.ReadFromJsonAsync<Created>())!.Id;
    }
    private sealed record Created(int Id);

    private static async Task DoneAsync(HttpClient client, int task, bool throughThePage)
    {
        var response = throughThePage
            ? await PostAsync(client, $"/tasks/{task}/done", "/tasks/new")
            : await ApiAsync(client, $"/api/tasks/{task}/done", null);
        Assert.True((int)response.StatusCode < 400, response.StatusCode.ToString());
    }

    private static async Task<HttpResponseMessage> ApiAsync(HttpClient client, string path, HttpContent? content)
    {
        var request = new HttpRequestMessage(HttpMethod.Post, path) { Content = content };
        request.Headers.Add("X-CSRF-TOKEN", await Browser.TokenFromAsync(client, "/tasks/quick"));
        return await client.SendAsync(request);
    }

    private static async Task<HttpResponseMessage> PostAsync(HttpClient client, string path, string formPage, params (string Name, object Value)[] fields)
    {
        var form = fields.ToDictionary(f => f.Name, f => Convert.ToString(f.Value, CultureInfo.InvariantCulture)!);
        form["__RequestVerificationToken"] = await Browser.TokenFromAsync(client, formPage);
        return await client.PostAsync(path, new FormUrlEncodedContent(form));
    }

    private static async Task<string> NewsAsync(HttpClient client) =>
        WebUtility.HtmlDecode(await client.GetStringAsync("/notifications"));
}
