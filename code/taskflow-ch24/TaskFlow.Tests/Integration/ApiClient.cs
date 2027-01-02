using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 15: what the tests of the API need again and again.
public static class ApiClient
{
    public static async Task<HttpClient> SignedInAsync(TaskFlowFactory factory)
    {
        // The very first user gets the sample tasks. So somebody else registers before.
        await Browser.RegisterAsync(factory.CreateClient(), $"{Guid.NewGuid():N}@example.com", "First");
        var client = factory.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false });
        await Browser.RegisterAsync(client, $"{Guid.NewGuid():N}@example.com", "Ana");
        return client;
    }

    public static async Task<HttpResponseMessage> PostAsync(HttpClient client, string path, object body, string? key = null)
    {
        var request = new HttpRequestMessage(HttpMethod.Post, path) { Content = JsonContent.Create(body) };
        request.Headers.Add("X-CSRF-TOKEN", await Browser.TokenFromAsync(client, "/tasks/quick"));
        if (key is not null) request.Headers.Add("Idempotency-Key", key);
        return await client.SendAsync(request);
    }

    public static async Task<int> AddTaskAsync(HttpClient client, string title) =>
        (await (await PostAsync(client, "/api/tasks", new { title })).Content.ReadFromJsonAsync<Created>())!.Id;

    public sealed record Created(int Id, string Title);
}
