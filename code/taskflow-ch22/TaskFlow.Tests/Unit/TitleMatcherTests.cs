using TaskFlow.Models;
using TaskFlow.Services;

namespace TaskFlow.Tests.Unit;

[Trait("Req", "FR-DUP-1")]
public class TitleMatcherTests
{
    [Theory]
    [InlineData("Buy milk", "buy milk")]
    [InlineData("  Buy   MILK! ", "buy milk")]
    [InlineData("Buy milk?", "buy milk")]
    [InlineData("Buy milk !", "buy milk")]              // a space before the mark
    [InlineData("v1.0 release", "v1.0 release")]        // a dot in the middle stays
    [InlineData("", "")]
    [InlineData("   ", "")]
    [InlineData(null, "")]
    public void Key_KeepsOnlyWhatMatters(string? title, string expected)
    {
        Assert.Equal(expected, TitleMatcher.Key(title));
    }

    [Fact]
    public void FindOpenDuplicate_FindsAnOpenTaskWithTheSameKey()
    {
        var tasks = new[] { Task("Call Ana"), Task("Renew passport") };
        Assert.Same(tasks[1], TitleMatcher.FindOpenDuplicate("renew PASSPORT!", tasks));
    }

    [Fact]
    public void FindOpenDuplicate_IgnoresFinishedTasks()
    {
        Assert.Null(TitleMatcher.FindOpenDuplicate("Renew passport", [Task("Renew passport", done: true)]));
    }

    [Fact]
    public void FindOpenDuplicate_OtherWordsAreAnotherTask()
    {
        Assert.Null(TitleMatcher.FindOpenDuplicate("Renew my passport", [Task("Renew passport")]));
    }

    [Fact]
    public void FindOpenDuplicate_NothingToCompare_FindsNothing()
    {
        Assert.Null(TitleMatcher.FindOpenDuplicate("  ", [Task("Renew passport")]));
        Assert.Null(TitleMatcher.FindOpenDuplicate("Renew passport", []));
    }

    private static TaskItem Task(string title, bool done = false) => new() { Title = title, Done = done };
}
