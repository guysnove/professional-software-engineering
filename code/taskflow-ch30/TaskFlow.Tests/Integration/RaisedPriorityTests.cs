using System.Net;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 19: is the rule really used on the page? It is November 23, 2026.
[Trait("Req", "FR-PRIO-1")]
public class RaisedPriorityTests(WorkflowFactory app) : IClassFixture<WorkflowFactory>
{
    [Theory]
    [InlineData("2026-11-23", "priority-medium", "raised from Low: due today")]
    [InlineData("2026-11-20", "priority-high", "raised from Low: overdue")]
    [InlineData("2026-12-24", "priority-low", null)]
    public async Task TheList_ShowsTheLevel_AndTheReason(string due, string level, string? reason)
    {
        var (ana, _) = await app.NewUserAsync();
        await app.ReadAsync(async db =>                                   // the form refuses dates in the past
        {
            db.Tasks.Add(new() { Title = "Pay rent", Priority = "Low", Due = DateOnly.Parse(due, null), UserId = db.Users.Max(u => u.Id) });
            return await db.SaveChangesAsync();
        });

        string page = WebUtility.HtmlDecode(await ana.GetStringAsync("/tasks"));

        Assert.Contains(level, page);
        if (reason is null) Assert.DoesNotContain("raised from", page);
        else Assert.Contains(reason, page);
    }
}
