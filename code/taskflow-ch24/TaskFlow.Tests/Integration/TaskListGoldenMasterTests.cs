using System.Globalization;
using System.Net;
using System.Net.Http.Json;
using System.Text;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Mvc.Testing;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 9: what the task list shows for 240 addresses, compared with an approved file.
// If the list changes on purpose: read TaskList.received.txt, and make it the new approved file.
[Trait("Req", "FR-LIST-1")]
public class TaskListGoldenMasterTests
{
    [Fact]
    public async Task TheListShowsWhatItAlwaysShowed()
    {
        using var factory = new TaskFlowFactory();
        var ana = factory.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false });
        await Browser.RegisterAsync(ana, "ana@example.com", "Ana");           // the first user gets the four sample tasks
        int done = await AddAsync(ana, "Login report", "High");
        await AddAsync(ana, "Archive old reports", "Low");
        await AddAsync(ana, "Fix the login", "Medium");
        await ana.PostAsync($"/tasks/{done}/done", new FormUrlEncodedContent(new Dictionary<string, string>
        {
            ["__RequestVerificationToken"] = await Browser.TokenFromAsync(ana, "/tasks/new"),
        }));

        var seen = new StringBuilder();
        foreach (string? show in new[] { null, "all", "open", "OPEN" })
            foreach (string? sort in new[] { null, "due", "priority", "title", "nonsense" })
                foreach (string? project in new[] { null, "1", "999" })
                    foreach (string? q in new[] { null, "  ", "report", "LOGIN the" })
                    {
                        string address = $"/tasks?show={show}&sort={sort}&project={project}&q={Uri.EscapeDataString(q ?? "")}";
                        seen.Append(CultureInfo.InvariantCulture, $"{address}  {Describe(await ana.GetStringAsync(address))}\n");
                    }

        string folder = Path.Combine(AppContext.BaseDirectory, "../../../Integration");
        string approved = Path.Combine(folder, "TaskList.approved.txt"), received = Path.Combine(folder, "TaskList.received.txt");
        string now = seen.ToString(), before = File.Exists(approved) ? await File.ReadAllTextAsync(approved) : "";
        if (now != before) await File.WriteAllTextAsync(received, now);
        else File.Delete(received);
        Assert.True(now == before, $"The task list has changed. Compare {Path.GetFileName(approved)} with {Path.GetFileName(received)}.");
    }

    // What a person sees: the chosen links, the number of open tasks, and the titles in their order.
    private static string Describe(string html)
    {
        html = WebUtility.HtmlDecode(html);
        var chosen = Regex.Matches(html, "<a [^>]*aria-current=\"true\"[^>]*>([^<]+)</a>").Select(m => m.Groups[1].Value);
        string left = Regex.Match(html, @"(\d+ of \d+) tasks still to do").Groups[1].Value;
        var rows = Regex.Matches(html, "<tr class=\"(task-done|)\">.*?<a [^>]*>([^<]+)</a>", RegexOptions.Singleline)
                        .Select(m => m.Groups[2].Value + (m.Groups[1].Value == "" ? "" : " (done)"));
        return $"[{string.Join(", ", chosen)}] {left}: {string.Join(" | ", rows)}";
    }

    private static async Task<int> AddAsync(HttpClient client, string title, string priority)
    {
        var request = new HttpRequestMessage(HttpMethod.Post, "/api/tasks") { Content = JsonContent.Create(new { title, priority }) };
        request.Headers.Add("X-CSRF-TOKEN", await Browser.TokenFromAsync(client, "/tasks/quick"));
        var response = await client.SendAsync(request);
        return (await response.Content.ReadFromJsonAsync<Created>())!.Id;
    }

    private sealed record Created(int Id);
}
