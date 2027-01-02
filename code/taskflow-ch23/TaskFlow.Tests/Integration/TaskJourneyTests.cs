using System.Globalization;
using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using TaskFlow.Models;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 18: the whole way of a new task, from the request to the row in the database.
// A task can come in through two doors, the form and the API. Each test tries both.
public class TaskJourneyTests(WorkflowFactory app) : IClassFixture<WorkflowFactory>
{
    public enum Door { Form, Api }

    [Theory, Trait("Req", "FR-TASK-1")]
    [InlineData(Door.Form)]
    [InlineData(Door.Api)]
    public async Task ANewTask_ArrivesInTheDatabase_JustAsItWasSent(Door door)
    {
        var (ana, email) = await app.NewUserAsync();

        var response = await SendAsync(door, ana, title: "  Pay rent ", priority: "High", due: "2026-11-30", notes: "");

        Assert.Equal(door == Door.Form ? HttpStatusCode.Redirect : HttpStatusCode.Created, response.StatusCode);
        var task = Assert.Single(await TasksOfAsync(email));
        Assert.Equal(("Pay rent", "High", new DateOnly(2026, 11, 30)), (task.Title, task.Priority, task.Due));
        Assert.Equal(new DateOnly(2026, 11, 23), task.CreatedOn);
        Assert.False(task.Done);
        Assert.Null(task.Notes);                                            // no notes are no notes, whichever door they came through
    }

    [Theory, Trait("Req", "FR-TASK-1")]
    [InlineData(Door.Form, "ab")]
    [InlineData(Door.Api, "ab")]
    [InlineData(Door.Form, "  a  ")]                                        // five characters, and only one of them counts
    [InlineData(Door.Api, "  a  ")]
    public async Task ATitleThatIsTooShort_IsRefused_AndNothingIsStored(Door door, string title)
    {
        var (ana, email) = await app.NewUserAsync();
        var response = await SendAsync(door, ana, title, "Low", due: "", notes: "");
        Assert.Contains("A title needs 3 to 80 characters.", await response.Content.ReadAsStringAsync());
        Assert.Empty(await TasksOfAsync(email));
    }

    [Fact, Trait("Req", "FR-TASK-2")]
    public async Task BenCannotSeeIt()
    {
        var (ana, email) = await app.NewUserAsync();
        await SendAsync(Door.Api, ana, "Pay rent", "High", "", "");
        int id = Assert.Single(await TasksOfAsync(email)).Id;
        var (ben, _) = await app.NewUserAsync("Ben");

        Assert.Equal(HttpStatusCode.NotFound, (await ben.GetAsync($"/tasks/{id}")).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await ben.GetAsync($"/api/tasks/{id}")).StatusCode);
        Assert.DoesNotContain("Pay rent", await ben.GetStringAsync("/tasks"));
    }

    [Fact, Trait("Req", "FR-ACC-1")]
    public async Task AStranger_IsSentToTheSignIn_OrGets401()
    {
        var stranger = app.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false });
        var page = await stranger.GetAsync("/tasks/new");
        Assert.Equal("/account/signin", page.Headers.Location!.AbsolutePath, ignoreCase: true);
        Assert.Equal(HttpStatusCode.Unauthorized, (await stranger.GetAsync("/api/tasks")).StatusCode);
    }

    private static async Task<HttpResponseMessage> SendAsync(Door door, HttpClient client, string title, string priority, string due, string notes)
    {
        if (door == Door.Api) return await ApiClient.PostAsync(client, "/api/tasks", new { title, priority, due = due == "" ? null : due, notes });
        return await client.PostAsync("/tasks/new", new FormUrlEncodedContent(new Dictionary<string, string>
        {
            ["Title"] = title,
            ["Priority"] = priority,
            ["Due"] = due,
            ["ProjectId"] = "",                                              // a browser sends empty fields, too
            ["Notes"] = notes,
            ["__RequestVerificationToken"] = await Browser.TokenFromAsync(client, "/tasks/new"),
        }));
    }

    private Task<List<TaskItem>> TasksOfAsync(string email) =>
        app.ReadAsync(db => db.Tasks.Where(t => db.Users.Single(u => u.Email == email).Id == t.UserId).ToListAsync());
}
