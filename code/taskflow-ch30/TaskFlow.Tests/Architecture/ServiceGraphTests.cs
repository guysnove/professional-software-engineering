using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;
using TaskFlow.Data;
using TaskFlow.Notifications;
using TaskFlow.Services;
using TaskFlow.Tests.Integration;

namespace TaskFlow.Tests.Architecture;

// Book 2, chapter 13: checks the list of services that the real app has registered.
public class ServiceGraphTests : IClassFixture<ServiceGraphTests.Recorder>
{
    private readonly IServiceCollection _services;

    public ServiceGraphTests(Recorder app)
    {
        app.CreateClient();                                                   // starts the app
        _services = app.Registered!;
    }

    [Fact]
    public void EachService_CanBeBuilt_AndNoneLivesLongerThanWhatItHolds()
    {
        using var provider = _services.BuildServiceProvider(new ServiceProviderOptions { ValidateOnBuild = true, ValidateScopes = true });
        Assert.NotNull(provider);
    }

    [Theory]
    [InlineData(typeof(TaskFlowDbContext), ServiceLifetime.Scoped)]           // remembers the changes of one request
    [InlineData(typeof(ITaskRepository), ServiceLifetime.Scoped)]             // uses the database context
    [InlineData(typeof(ICurrentUser), ServiceLifetime.Scoped)]                // somebody else in each request
    [InlineData(typeof(Notifier), ServiceLifetime.Scoped)]
    [InlineData(typeof(IEmailSender), ServiceLifetime.Singleton)]             // keeps nothing about anybody
    [InlineData(typeof(IOutgoingEmails), ServiceLifetime.Scoped)]             // writes in the same transaction as the request
    [InlineData(typeof(TimeProvider), ServiceLifetime.Singleton)]
    public void ImportantServices_LiveAsLongAsPlanned(Type service, ServiceLifetime expected) =>
        Assert.Equal(expected, _services.Last(s => s.ServiceType == service).Lifetime);

    [Fact]
    public async Task TheProjectRule_IsOneObjectInARequest()
    {
        await using var provider = _services.BuildServiceProvider();
        await using var scope = provider.CreateAsyncScope();
        var inTheList = scope.ServiceProvider.GetServices<INewTaskRule>().OfType<ProjectExistsRule>().Single();
        Assert.Same(inTheList, scope.ServiceProvider.GetRequiredService<ProjectExistsRule>());
    }

    public sealed class Recorder : TaskFlowFactory
    {
        public IServiceCollection? Registered { get; private set; }

        protected override void ConfigureWebHost(IWebHostBuilder builder)
        {
            base.ConfigureWebHost(builder);
            builder.ConfigureTestServices(services => Registered = services);
        }
    }
}
