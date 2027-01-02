using System.Data.Common;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using TaskFlow.Data;
using TaskFlow.Models;
using TaskFlow.Services;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 14: asks SQLite how it will answer the query that runs on every page.
[Trait("Req", "NFR-SPEED-2")]
public class QueryPlanTests
{
    [Fact]
    public async Task CountingDueTasks_UsesTheIndex_ForUserAndDate()
    {
        using var connection = new SqliteConnection("Data Source=:memory:");
        connection.Open();
        var recorder = new Recorder();
        using var db = new TaskFlowDbContext(new DbContextOptionsBuilder<TaskFlowDbContext>().UseSqlite(connection).AddInterceptors(recorder).Options);
        await db.Database.MigrateAsync();

        await new EfTaskRepository(db, TimeProvider.System, new ThisUser(1)).CountDueAsync(new DateOnly(2026, 12, 1), 2);

        Assert.Contains("(UserId=? AND Due", await PlanAsync(connection, recorder.Last!), StringComparison.Ordinal);
    }

    // Book 2, chapter 26: the steps of a whole page with ONE question. In a loop, it would be 50, and with a database server, each one a journey.
    [Fact, Trait("Req", "NFR-SPEED-4")]
    public async Task CountingTheStepsOf50Tasks_AsksOnce()
    {
        using var connection = new SqliteConnection("Data Source=:memory:");
        connection.Open();
        var recorder = new Recorder();
        using var db = new TaskFlowDbContext(new DbContextOptionsBuilder<TaskFlowDbContext>().UseSqlite(connection).AddInterceptors(recorder).Options);
        await db.Database.MigrateAsync();
        db.Users.Add(new User { Id = 1, Email = "ana@example.com", DisplayName = "Ana" });
        db.Tasks.AddRange(Enumerable.Range(1, 50).Select(i => new TaskItem
        {
            Id = i,
            Title = $"Task {i}",
            UserId = 1,
            Steps = i == 50 ? [] : [new() { Text = "One", Done = true }, new() { Text = "Two" }],
        }));
        await db.SaveChangesAsync();
        recorder.Count = 0;

        var steps = await new EfTaskRepository(db, TimeProvider.System, new ThisUser(1)).CountStepsAsync([.. Enumerable.Range(1, 50)]);

        Assert.Equal(1, recorder.Count);
        Assert.Equal("1 of 2 steps done", steps[1].ToString());
        Assert.False(steps.ContainsKey(50));
    }

    // Book 2, chapter 16: the visitor has gone, so the database does not have to search any more.
    [Fact]
    public async Task ACanceledRequest_AsksNoMoreQuestions()
    {
        using var connection = new SqliteConnection("Data Source=:memory:");
        connection.Open();
        using var db = new TaskFlowDbContext(new DbContextOptionsBuilder<TaskFlowDbContext>().UseSqlite(connection).Options);
        await db.Database.MigrateAsync();
        var tasks = new EfTaskRepository(db, TimeProvider.System, new ThisUser(1));
        await Assert.ThrowsAnyAsync<OperationCanceledException>(() => tasks.PageAsync(null, 1, 20, new CancellationToken(canceled: true)));
    }

    private static async Task<string> PlanAsync(SqliteConnection connection, DbCommand query)
    {
        using var explain = connection.CreateCommand();
        explain.CommandText = "EXPLAIN QUERY PLAN " + query.CommandText;
        foreach (SqliteParameter p in query.Parameters) explain.Parameters.AddWithValue(p.ParameterName, p.Value);
        using var rows = await explain.ExecuteReaderAsync();
        var lines = new List<string>();
        while (await rows.ReadAsync()) lines.Add(rows.GetString(3));
        return string.Join("; ", lines);
    }

    private sealed class Recorder : DbCommandInterceptor
    {
        public DbCommand? Last { get; private set; }
        public int Count { get; set; }

        public override ValueTask<InterceptionResult<DbDataReader>> ReaderExecutingAsync(DbCommand command, CommandEventData eventData,
            InterceptionResult<DbDataReader> result, CancellationToken cancellationToken = default)
        {
            Count++;
            if (command.CommandText.Contains("COUNT", StringComparison.Ordinal)) Last = command;
            return ValueTask.FromResult(result);
        }
    }

    private sealed class ThisUser(int id) : ICurrentUser
    {
        public int Id => id;
        public bool IsSignedIn => true;
    }
}
