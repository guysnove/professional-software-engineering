using TaskFlow.Models;
using TaskFlow.Services;

namespace TaskFlow.Tests.Unit;

[Trait("Req", "FR-FIND-1")]
public class TaskSearchTests
{
    private static readonly List<TaskItem> Tasks =
    [
        new() { Id = 1, Title = "Fix login bug" },
        new() { Id = 2, Title = "Login page: new design" },
        new() { Id = 3, Title = "Write the bug report" },
        new() { Id = 4, Title = "Update the blog" },
    ];

    [Theory]
    [InlineData("login", new[] { 1, 2 })]
    [InlineData("LOGIN", new[] { 1, 2 })]               // capitals do not matter
    [InlineData("bug login", new[] { 1 })]              // every word, in any order
    [InlineData("  bug   login ", new[] { 1 })]         // extra spaces
    [InlineData("log", new int[0])]                     // a part of a word is not a word
    [InlineData("bug bug", new[] { 1, 3 })]             // the same word twice
    [InlineData("holiday", new int[0])]
    public void Filter_FindsTasksWithEveryWord(string search, int[] expected)
    {
        Assert.Equal(expected, TaskSearch.Filter(Tasks, search).Select(t => t.Id));
    }

    [Theory]
    [InlineData(null)]
    [InlineData("")]
    [InlineData("   ")]
    [InlineData("?!")]
    public void Filter_WithoutWords_ReturnsEverything(string? search)
    {
        Assert.Equal(4, TaskSearch.Filter(Tasks, search).Count);
    }

    [Fact]
    public void Words_KeepsEachWordOnce() => Assert.Equal(2, TaskSearch.Words("Login login: page").Count);
}
