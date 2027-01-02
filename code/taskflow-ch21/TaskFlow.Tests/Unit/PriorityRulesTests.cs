using TaskFlow.Models;

namespace TaskFlow.Tests.Unit;

// Book 2, chapter 19: written before the code. From top to bottom, in the order in which the tests came into being.
[Trait("Req", "FR-PRIO-1")]
public class PriorityRulesTests
{
    private static readonly DateOnly Today = new(2026, 11, 23);

    private static EffectivePriority For(string chosen, int? dueIn, bool done = false) =>
        PriorityRules.For(new TaskItem { Title = "Test", Priority = chosen, Due = dueIn is int days ? Today.AddDays(days) : null, Done = done }, Today);

    [Theory]
    [InlineData("Low")]
    [InlineData("Medium")]
    [InlineData("High")]
    public void WithoutADate_TheChosenPriorityCounts(string chosen) =>
        Assert.Equal(new EffectivePriority(chosen), For(chosen, dueIn: null));

    [Theory]
    [InlineData("Low", -1)]
    [InlineData("Medium", -30)]
    public void Overdue_IsHigh(string chosen, int dueIn) =>
        Assert.Equal(new EffectivePriority("High", "overdue"), For(chosen, dueIn));

    [Theory]
    [InlineData("Low", 0, "Medium", "due today")]
    [InlineData("Medium", 1, "High", "due tomorrow")]
    [InlineData("High", 1, "High", null)]                       // nothing is above High
    [InlineData("Low", 2, "Low", null)]                         // the edge: two days are still far away
    public void DueTodayOrTomorrow_IsOneLevelHigher(string chosen, int dueIn, string level, string? because) =>
        Assert.Equal(new EffectivePriority(level, because), For(chosen, dueIn));

    [Theory]
    [InlineData(-3)]
    [InlineData(0)]
    [InlineData(1)]
    public void AFinishedTask_IsNotRaised(int dueIn) =>
        Assert.Equal(new EffectivePriority("Low"), For("Low", dueIn, done: true));

    // Found while looking at the page: “raised from High”, although nothing was raised.
    [Fact]
    public void OverdueAndHighAlready_IsNotCalledRaised() =>
        Assert.Equal(new EffectivePriority("High"), For("High", dueIn: -2));
}
