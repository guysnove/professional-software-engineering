using TaskFlow.Services;

namespace TaskFlow.Tests.Unit;

// Task numbers: 1 Design, 2 Build, 3 Test, 4 Docs, 5 Deploy. Each pair: (task, the task it waits for).
[Trait("Req", "FR-DEP-1")]
public class DependencyGraphTests
{
    private static readonly (int, int)[] Release = [(2, 1), (3, 2), (4, 2), (5, 3), (5, 4)];

    [Fact]
    public void NoCircle_ReturnsNull() => Assert.Null(DependencyGraph.CycleIfAdded(Release, 5, 1));

    [Fact]
    public void ATaskCannotWaitForItself() => Assert.Equal([3, 3], DependencyGraph.CycleIfAdded([], 3, 3));

    [Fact]
    public void TwoTasksCannotWaitForEachOther() => Assert.Equal([3, 2, 3], DependencyGraph.CycleIfAdded([(3, 2)], 2, 3));

    [Fact]
    public void ALongerCircle_IsFound() => Assert.Equal([5, 2, 3, 5], DependencyGraph.CycleIfAdded([(3, 2), (5, 3)], 2, 5));

    [Fact]
    public void TwoWaysToTheSameTask_AreNotACircle() => Assert.Null(DependencyGraph.CycleIfAdded(Release, 5, 2));
}
