using Microsoft.AspNetCore.Identity;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging.Abstractions;
using TaskFlow.Data;
using TaskFlow.Models;
using TaskFlow.Services;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 20: the first account becomes the administrator. And if two people are the first ones, in the same moment?
[Trait("Category", "Security"), Trait("Req", "FR-ACC-2")]
public sealed class FirstAdministratorTests : IDisposable
{
    private static readonly string[] Names = ["ana", "ben"];
    private readonly string _file = Path.Combine(Path.GetTempPath(), $"taskflow-admin-{Guid.NewGuid():N}.db");

    [Fact]
    public async Task TwoFirstUsers_AtOnce_OnlyOneIsTheAdministrator()
    {
        using var setup = Open();
        await setup.Database.MigrateAsync();
        using var hasher = new WaitsForTwo();

        await Task.WhenAll(Names.Select(name => Task.Factory.StartNew(async () =>
        {
            using var db = Open();
            var accounts = new AccountService(new EfAccountStore(db), hasher, TimeProvider.System, NullLogger<AccountService>.Instance);
            await accounts.RegisterAsync(new RegisterInput { Email = name + "@example.com", DisplayName = name, Password = "long-enough-1" });
        }, CancellationToken.None, TaskCreationOptions.LongRunning, TaskScheduler.Default).Unwrap()));

        Assert.Equal(2, await setup.Users.CountAsync());
        Assert.Equal(1, await setup.Users.CountAsync(u => u.IsAdmin));
    }

    // Makes the worst moment certain: both are at the slow step, the password, at the same time.
    private sealed class WaitsForTwo : PasswordHasher<User>, IDisposable
    {
        private readonly Barrier _here = new(2);

        public void Dispose() => _here.Dispose();

        public override string HashPassword(User user, string password)
        {
            _here.SignalAndWait(TimeSpan.FromSeconds(5));
            return base.HashPassword(user, password);
        }
    }

    private TaskFlowDbContext Open() => new(new DbContextOptionsBuilder<TaskFlowDbContext>().UseSqlite($"Data Source={_file}").Options);

    public void Dispose()
    {
        SqliteConnection.ClearAllPools();
        File.Delete(_file);
    }
}
