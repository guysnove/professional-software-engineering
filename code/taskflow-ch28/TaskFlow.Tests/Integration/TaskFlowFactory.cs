using System.Net;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;
using TaskFlow.Data;

namespace TaskFlow.Tests.Integration;

// Starts the real TaskFlow in memory, for integration tests: real middleware, real controllers, real database.
// Each factory gets its own SQLite file, so tests never touch taskflow.db.
public class TaskFlowFactory : WebApplicationFactory<Program>
{
    private readonly string _dbFile = Path.Combine(Path.GetTempPath(), $"taskflow-test-{Guid.NewGuid():N}.db");

    // Book 2, chapter 10: the e-mails of these tests, as files.
    public string MailFolder { get; } = Path.Combine(Path.GetTempPath(), $"taskflow-mail-{Guid.NewGuid():N}");

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseSetting("ConnectionStrings:TaskFlow", $"Data Source={_dbFile}");
        // Chapter 30: every test registers new users, all from the same address.
        // The real limit (5 a minute) would answer 429 after five; the tests aren't attackers.
        builder.UseSetting("RateLimits:SignInPerMinute", "1000");
        builder.UseSetting("TaskFlow:MinutesBetweenReminders", "0");     // the tests start the reminders themselves
        builder.UseSetting("Email:PickupFolder", MailFolder);
        builder.UseSetting("Email:SecondsBetweenLooks", "0.1");          // the tests do not want to wait for 5 seconds
        builder.UseEnvironment("Development");
    }

    // Book 2, chapter 18: looks into the database of the running app, like a request would.
    public async Task<T> ReadAsync<T>(Func<TaskFlowDbContext, Task<T>> read)
    {
        using var scope = Services.CreateScope();
        return await read(scope.ServiceProvider.GetRequiredService<TaskFlowDbContext>());
    }

    // Somebody new, with an address that nobody else has. If this fails, the test ends here, and not three lines later.
    public async Task<(HttpClient Client, string Email)> NewUserAsync(string name = "Ana")
    {
        string email = $"{name}-{Guid.NewGuid():N}@example.com";
        var client = CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false });
        var response = await Browser.RegisterAsync(client, email, name);
        Assert.Equal(HttpStatusCode.Redirect, response.StatusCode);
        return (client, email);
    }

    protected override void Dispose(bool disposing)
    {
        base.Dispose(disposing);
        Microsoft.Data.Sqlite.SqliteConnection.ClearAllPools();
        if (File.Exists(_dbFile)) File.Delete(_dbFile);
        if (Directory.Exists(MailFolder)) Directory.Delete(MailFolder, recursive: true);
    }
}
