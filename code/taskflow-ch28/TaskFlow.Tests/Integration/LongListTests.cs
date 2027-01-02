using Microsoft.Extensions.DependencyInjection;
using TaskFlow.Data;
using TaskFlow.Models;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 26
[Trait("Req", "FR-LIST-3")]
public class LongListTests(TaskFlowFactory factory) : IClassFixture<TaskFlowFactory>
{
    [Fact]
    public async Task TheSecondPage_KeepsTheFilter_AndShowsTheRest()
    {
        await factory.NewUserAsync();                          // the very first user gets sample tasks
        var (client, email) = await factory.NewUserAsync();
        using (var scope = factory.Services.CreateScope())
        {
            var db = scope.ServiceProvider.GetRequiredService<TaskFlowDbContext>();
            int user = db.Users.Single(u => u.Email == email).Id;
            db.Tasks.AddRange(Enumerable.Range(1, 60).Select(i => new TaskItem { Title = $"Number {i:00}", UserId = user }));
            await db.SaveChangesAsync();
        }

        string first = await client.GetStringAsync("/tasks?show=open&sort=title");
        string second = await client.GetStringAsync("/tasks?show=open&sort=title&page=2");

        Assert.Contains("60 of 60 tasks still to do", first, StringComparison.Ordinal);
        Assert.Contains("Number 50<", first, StringComparison.Ordinal);
        Assert.DoesNotContain("Number 51<", first, StringComparison.Ordinal);
        Assert.Matches("href=\"/[Tt]asks\\?show=open&amp;sort=title&amp;page=2\"", first);
        Assert.Contains("Number 51<", second, StringComparison.Ordinal);
        Assert.DoesNotContain("Number 50<", second, StringComparison.Ordinal);
    }
}
