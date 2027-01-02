using System.Net;
using System.Net.Http.Json;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 15: page by page, and without surprising the programs that use the list already.
[Trait("Req", "FR-API-1")]
public class ApiListTests(TaskFlowFactory factory) : IClassFixture<TaskFlowFactory>
{
    [Fact]
    public async Task ThreePages_ContainEachTaskOnce()
    {
        var ana = await ApiClient.SignedInAsync(factory);
        var ids = new List<int>();
        for (int i = 1; i <= 5; i++) ids.Add(await ApiClient.AddTaskAsync(ana, $"Task {i}"));

        var seen = new List<int>();
        string? next = "/api/tasks?page=1&pageSize=2";
        while (next is not null)
        {
            var response = await ana.GetAsync(next);
            seen.AddRange((await response.Content.ReadFromJsonAsync<List<ApiClient.Created>>())!.Select(t => t.Id));
            Assert.Equal("5", response.Headers.GetValues("X-Total-Count").Single());
            next = response.Headers.TryGetValues("Link", out var links) ? links.Single().Split('<', '>')[1] : null;
        }
        Assert.Equal(ids.Order(), seen.Order());
    }

    [Fact]
    public async Task WithoutParameters_AllTasksCome_AsBefore()
    {
        var ana = await ApiClient.SignedInAsync(factory);
        for (int i = 1; i <= 3; i++) await ApiClient.AddTaskAsync(ana, $"Task {i}");
        Assert.Equal(3, (await ana.GetFromJsonAsync<List<ApiClient.Created>>("/api/tasks"))!.Count);
    }

    [Fact]
    public async Task OnlyOpenTasks()
    {
        var ana = await ApiClient.SignedInAsync(factory);
        int done = await ApiClient.AddTaskAsync(ana, "Done");
        await ApiClient.AddTaskAsync(ana, "Open");
        await ApiClient.PostAsync(ana, $"/api/tasks/{done}/done", new { });
        Assert.Equal("Open", (await ana.GetFromJsonAsync<List<ApiClient.Created>>("/api/tasks?done=false"))!.Single().Title);
    }

    [Theory]
    [InlineData("pageSize=500")]
    [InlineData("page=0")]
    public async Task ANonsensePage_IsRefused(string query)
    {
        var ana = await ApiClient.SignedInAsync(factory);
        Assert.Equal(HttpStatusCode.BadRequest, (await ana.GetAsync("/api/tasks?" + query)).StatusCode);
    }
}
