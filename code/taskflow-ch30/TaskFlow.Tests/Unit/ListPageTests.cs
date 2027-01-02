using TaskFlow.Services;

namespace TaskFlow.Tests.Unit;

[Trait("Req", "FR-LIST-3")]
public class ListPageTests
{
    [Theory]
    [InlineData(0, 1, 0, 1, 1)]            // nothing at all is one empty page
    [InlineData(50, 1, 50, 1, 1)]          // exactly full
    [InlineData(51, 2, 1, 2, 2)]
    [InlineData(120, 2, 50, 2, 3)]
    [InlineData(120, 99, 20, 3, 3)]        // beyond the end: the last one
    [InlineData(120, -5, 50, 1, 3)]
    public void Cut_GivesAtMost50_AndNeverFails(int count, int asked, int items, int number, int last)
    {
        var page = ListPage.Cut<int>([.. Enumerable.Range(1, count)], asked);
        Assert.Equal((items, number, last, count), (page.Items.Count, page.Number, page.Last, page.All.Count));
    }
}
