using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;
using TaskFlow.Data;
using TaskFlow.Models;
using TaskFlow.Services;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 5: the rules "overdue" and "due soon" exist twice, in C# and in a query.
// This test fails if somebody changes only one of them.
[Trait("Req", "FR-DUE-1")]
public class DueCountsTests : IClassFixture<TaskFlowFactory>
{
    private readonly TaskFlowFactory _factory;

    public DueCountsTests(TaskFlowFactory factory) => _factory = factory;

    private sealed class ThisUser(int id) : ICurrentUser
    {
        public int Id => id;
        public bool IsSignedIn => true;
    }

    [Fact]
    public async Task TheQuery_AndTheRulesInCSharp_Agree()
    {
        using var scope = _factory.Services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<TaskFlowDbContext>();
        var today = new DateOnly(2026, 12, 15);

        var user = new User { Email = $"{Guid.NewGuid():N}@example.com", DisplayName = "Ana", PasswordHash = "x" };
        foreach (int days in new[] { -30, -1, 0, 1, 2, 3, 40 })
        {
            foreach (bool done in new[] { false, true })
            {
                user.Tasks.Add(new TaskItem { Title = $"{days} days", Due = today.AddDays(days), Done = done });
            }
        }
        user.Tasks.Add(new TaskItem { Title = "no date" });
        db.Users.Add(user);
        await db.SaveChangesAsync();

        var counts = await new EfTaskRepository(db, TimeProvider.System, new ThisUser(user.Id)).CountDueAsync(today, 2);

        Assert.Equal(user.Tasks.Count(t => t.IsOverdue(today)), counts.Overdue);
        Assert.Equal(user.Tasks.Count(t => t.IsDueSoon(today, 2)), counts.DueSoon);
        Assert.Equal(new DueCounts(2, 3), counts);       // counted by hand: 30 and 1 days ago; today, in 1, in 2 days
    }
}
