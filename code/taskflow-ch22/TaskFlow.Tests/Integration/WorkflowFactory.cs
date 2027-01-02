using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Time.Testing;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 18: TaskFlow as users get it, with a clock that stands still.
public class WorkflowFactory : TaskFlowFactory
{
    public FakeTimeProvider Clock { get; } = new(new DateTimeOffset(2026, 11, 23, 9, 0, 0, TimeSpan.Zero));

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        base.ConfigureWebHost(builder);
        // Not “Development”: there, the first user gets sample tasks, and each test would have to know whether it came first.
        builder.UseEnvironment("Testing");
        builder.UseStaticWebAssets();                       // and still, a browser should find the styles
        builder.ConfigureTestServices(services => services.AddSingleton<TimeProvider>(Clock));
    }
}
