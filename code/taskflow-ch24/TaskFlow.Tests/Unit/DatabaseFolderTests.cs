using TaskFlow.Data;

namespace TaskFlow.Tests.Unit;

// Book 2, chapter 23: found in the exercise of January 2, 2027.
public class DatabaseFolderTests
{
    [Fact]
    public void AMissingFolder_IsNamed_TogetherWithTheSetting()
    {
        string folder = Path.Combine(Path.GetTempPath(), "taskflow-dta-" + Guid.NewGuid());
        var error = Assert.Throws<InvalidOperationException>(() => SampleData.CheckFolder($"Data Source={Path.Combine(folder, "taskflow.db")}"));
        Assert.Contains(folder, error.Message);
        Assert.Contains("ConnectionStrings:TaskFlow", error.Message);
    }

    [Theory]
    [InlineData("Data Source=taskflow.db")]          // the folder in which TaskFlow was started
    [InlineData("Data Source=:memory:")]
    public void WhatWorksToday_StillWorks(string connection) => SampleData.CheckFolder(connection);
}
