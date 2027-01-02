using System.Data.Common;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using TaskFlow.Data;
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

        public override ValueTask<InterceptionResult<DbDataReader>> ReaderExecutingAsync(DbCommand command, CommandEventData eventData,
            InterceptionResult<DbDataReader> result, CancellationToken cancellationToken = default)
        {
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
