using System.Diagnostics;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;
using TaskFlow.Data;
using TaskFlow.Models;
using Xunit.Abstractions;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 5: how long do the pages take when a user has many tasks? It prints times and has no right or wrong.
//   dotnet test -c Release --filter Category=Growth --logger "console;verbosity=detailed"
// Leave it out of the normal run:   dotnet test --filter Category!=Growth
[Trait("Category", "Growth")]
[Trait("Req", "NFR-SPEED-1")]
public class PageGrowthTests(ITestOutputHelper output)
{
    [Fact]
    public async Task PrintTimes()
    {
        output.WriteLine($"{"tasks",6} {"new task",10} {"one task",10} {"task list",10}");
        foreach (int n in new[] { 100, 1_000, 2_000, 4_000, 8_000 })
        {
            using var factory = new TaskFlowFactory();
            var client = factory.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false });
            string email = $"{Guid.NewGuid():N}@example.com";
            await Browser.RegisterAsync(client, email, "Ana");
            int first;
            using (var scope = factory.Services.CreateScope())
            {
                var db = scope.ServiceProvider.GetRequiredService<TaskFlowDbContext>();
                var user = db.Users.Single(u => u.Email == email);
                var tasks = Enumerable.Range(1, n).Select(i => new TaskItem
                {
                    Title = $"Task {i}",
                    UserId = user.Id,
                    Due = new DateOnly(2027, 1, 1).AddDays(i % 300 - 150),
                    Steps = [.. Enumerable.Range(1, 3).Select(s => new TaskStep { Text = $"Step {s}", Position = s })],
                }).ToList();
                db.Tasks.AddRange(tasks);
                await db.SaveChangesAsync();
                first = tasks[0].Id;
            }
            output.WriteLine($"{n,6:N0} {await TimeAsync(client, "/tasks/new"),7:F0} ms {await TimeAsync(client, $"/tasks/{first}"),7:F0} ms {await TimeAsync(client, "/tasks?show=all"),7:F0} ms");
        }
    }

    private static async Task<double> TimeAsync(HttpClient client, string address)
    {
        for (int i = 0; i < 3; i++) (await client.GetAsync(address)).EnsureSuccessStatusCode();     // warm up
        var watch = Stopwatch.StartNew();
        for (int i = 0; i < 10; i++) await client.GetStringAsync(address);
        return watch.Elapsed.TotalMilliseconds / 10;
    }
}
