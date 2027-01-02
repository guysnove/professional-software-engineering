using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Options;
using NSubstitute;
using TaskFlow.Caching;
using TaskFlow.Models;
using TaskFlow.Services;
using TaskFlow.Settings;

namespace TaskFlow.Tests.Unit;

// Book 2, chapter 27: the easy part is to remember. These tests are mostly about forgetting.
[Trait("Req", "NFR-SPEED-5")]
public sealed class RememberedDueCountsTests : IDisposable
{
    private static readonly DateOnly Monday = new(2027, 1, 4);
    private readonly ITaskRepository _inner = Substitute.For<ITaskRepository>();
    private readonly MemoryCache _notes = new(new MemoryCacheOptions());

    public void Dispose() => _notes.Dispose();

    private RememberedDueCounts For(int user, int seconds = 30)
    {
        var who = Substitute.For<ICurrentUser>();
        who.Id.Returns(user);
        return new(_inner, _notes, who, Options.Create(new TaskFlowOptions { SecondsToRemember = seconds }));
    }

    private async Task AskedAsync(int times) => await _inner.Received(times).CountDueAsync(Arg.Any<DateOnly>(), 2);

    [Fact]
    public async Task TheSecondPage_DoesNotAskTheDatabase()
    {
        _inner.CountDueAsync(Monday, 2).Returns(new DueCounts(1, 3));
        await For(1).CountDueAsync(Monday, 2);
        Assert.Equal(new DueCounts(1, 3), await For(1).CountDueAsync(Monday, 2));
        await AskedAsync(1);
    }

    public static TheoryData<string, Func<ITaskRepository, Task>> Changes => new()
    {
        { "add", r => r.AddAsync(new TaskInput { Title = "New" }) },
        { "edit", r => r.UpdateAsync(7, new TaskInput { Title = "Other" }) },
        { "done", r => r.MarkDoneAsync(7) },
        { "delete", r => r.DeleteAsync(7) },
    };

    [Theory, MemberData(nameof(Changes), DisableDiscoveryEnumeration = true)]
    public async Task EachChange_ThrowsTheNoteAway(string what, Func<ITaskRepository, Task> change)
    {
        Assert.NotEmpty(what);
        await For(1).CountDueAsync(Monday, 2);
        await change(For(1));
        await For(1).CountDueAsync(Monday, 2);
        await AskedAsync(2);
    }

    [Fact]
    public async Task SomebodyElse_HasANoteOfTheirOwn()
    {
        await For(1).CountDueAsync(Monday, 2);
        await For(2).CountDueAsync(Monday, 2);
        await AskedAsync(2);
    }

    [Fact]
    public async Task AfterMidnight_TheNoteOfYesterdayIsNotUsed()
    {
        await For(1).CountDueAsync(Monday, 2);
        await For(1).CountDueAsync(Monday.AddDays(1), 2);
        await AskedAsync(2);
    }

    [Fact]
    public async Task ZeroSeconds_RemembersNothing()
    {
        await For(1, seconds: 0).CountDueAsync(Monday, 2);
        await For(1, seconds: 0).CountDueAsync(Monday, 2);
        await AskedAsync(2);
    }
}
