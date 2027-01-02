using System.Net;
using System.Net.Http.Json;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 15: a program that gets no answer may ask again, without creating a second task.
[Trait("Req", "FR-API-2")]
public class ApiRetryTests(TaskFlowFactory factory) : IClassFixture<TaskFlowFactory>
{
    [Fact]
    public async Task TheSameRequestTwice_CreatesOneTask()
    {
        var ana = await ApiClient.SignedInAsync(factory);
        var first = await ApiClient.PostAsync(ana, "/api/tasks", new { title = "Pay invoice" }, key: "k-1");
        var again = await ApiClient.PostAsync(ana, "/api/tasks", new { title = "Pay invoice" }, key: "k-1");

        Assert.Equal(HttpStatusCode.Created, again.StatusCode);
        Assert.Equal(first.Headers.Location, again.Headers.Location);
        Assert.Equal(await first.Content.ReadAsStringAsync(), await again.Content.ReadAsStringAsync());
        Assert.Equal(1, await CountAsync(ana));
    }

    [Fact]
    public async Task TheSameRequestTwice_InTheSameMoment_CreatesOneTask()
    {
        var ana = await ApiClient.SignedInAsync(factory);
        await Task.WhenAll(Enumerable.Range(0, 4).Select(_ => ApiClient.PostAsync(ana, "/api/tasks", new { title = "Pay invoice" }, key: "k-2")));
        Assert.Equal(1, await CountAsync(ana));
    }

    [Fact]
    public async Task TheSameKey_ForAnotherRequest_IsRefused()
    {
        var ana = await ApiClient.SignedInAsync(factory);
        await ApiClient.PostAsync(ana, "/api/tasks", new { title = "Pay invoice" }, key: "k-3");
        var other = await ApiClient.PostAsync(ana, "/api/tasks", new { title = "Buy a horse" }, key: "k-3");
        Assert.Equal(HttpStatusCode.UnprocessableEntity, other.StatusCode);
        Assert.Equal(1, await CountAsync(ana));
    }

    [Fact]
    public async Task ARefusedRequest_CanBeCorrected_WithTheSameKey()
    {
        var ana = await ApiClient.SignedInAsync(factory);
        Assert.Equal(HttpStatusCode.BadRequest, (await ApiClient.PostAsync(ana, "/api/tasks", new { title = "x" }, key: "k-4")).StatusCode);
        Assert.Equal(HttpStatusCode.Created, (await ApiClient.PostAsync(ana, "/api/tasks", new { title = "Pay invoice" }, key: "k-4")).StatusCode);
    }

    private static async Task<int> CountAsync(HttpClient client) => (await client.GetFromJsonAsync<List<ApiClient.Created>>("/api/tasks"))!.Count;
}
