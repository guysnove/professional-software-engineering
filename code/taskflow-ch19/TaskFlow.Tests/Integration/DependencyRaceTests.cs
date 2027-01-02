using System.Data.Common;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using TaskFlow.Data;
using TaskFlow.Models;
using TaskFlow.Services;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 14: two requests in the same moment. Each one alone is right, and together they would close a circle.
[Trait("Req", "FR-DEP-1")]
public sealed class DependencyRaceTests : IDisposable
{
    private readonly string _file = Path.Combine(Path.GetTempPath(), $"taskflow-race-{Guid.NewGuid():N}.db");

    [Fact]
    public async Task TwoOppositeArrows_AtTheSameTime_NeverCloseACircle()
    {
        var meeting = new Meeting(2);
        using TaskFlowDbContext setup = Open(null), first = Open(meeting), second = Open(meeting);
        await setup.Database.MigrateAsync();
        var ana = new User { Email = "ana@example.com", DisplayName = "Ana", PasswordHash = "x" };
        TaskItem text = new() { Title = "Write text", User = ana }, logo = new() { Title = "Order logo", User = ana };
        setup.Tasks.AddRange(text, logo);
        await setup.SaveChangesAsync();

        var user = new ThisUser(ana.Id);
        var results = await Task.WhenAll(
            Task.Run(() => new EfDependencyRepository(first, user).AddAsync(text.Id, logo.Id)),
            Task.Run(() => new EfDependencyRepository(second, user).AddAsync(logo.Id, text.Id)));

        Assert.Equal(1, await setup.Dependencies.CountAsync());
        Assert.Contains(results, r => r.Item1 == AddDependencyResult.Refused && r.Item2!.Contains("loop", StringComparison.Ordinal));
    }

    private TaskFlowDbContext Open(Meeting? meeting)
    {
        var options = new DbContextOptionsBuilder<TaskFlowDbContext>().UseSqlite($"Data Source={_file}");
        if (meeting is not null) options.AddInterceptors(meeting);
        return new(options.Options);
    }

    public void Dispose()
    {
        SqliteConnection.ClearAllPools();
        File.Delete(_file);
    }

    // Makes the worst moment certain: whoever has read the dependencies waits until the other one has read them too,
    // but two seconds at most. Otherwise, nobody would go on if the other one has to wait for a lock.
    private sealed class Meeting(int people) : DbCommandInterceptor
    {
        private readonly TaskCompletionSource _allHere = new();
        private int _here;

        public override async ValueTask<DbDataReader> ReaderExecutedAsync(DbCommand command, CommandExecutedEventData eventData,
            DbDataReader result, CancellationToken cancellationToken = default)
        {
            if (command.CommandText.Contains("FROM \"Dependencies\"", StringComparison.Ordinal))
            {
                if (Interlocked.Increment(ref _here) == people) _allHere.TrySetResult();
                await Task.WhenAny(_allHere.Task, Task.Delay(2000, cancellationToken));
            }
            return result;
        }
    }

    private sealed class ThisUser(int id) : ICurrentUser
    {
        public int Id => id;
        public bool IsSignedIn => true;
    }
}
