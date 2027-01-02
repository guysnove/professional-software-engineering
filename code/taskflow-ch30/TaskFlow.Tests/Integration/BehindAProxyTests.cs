using System.Net;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 25: found when TaskFlow ran behind a proxy in a container. Five wrong tries of ONE person, and nobody could sign in any more.
[Trait("Category", "Security")]
public class BehindAProxyTests(TaskFlowFactory factory) : IClassFixture<TaskFlowFactory>
{
    [Theory]
    [InlineData("172.31.25.3", "203.0.113.7")]           // our proxy: we believe it
    [InlineData("198.51.100.9", "198.51.100.9")]         // a stranger who pretends to be a proxy: we do not
    public async Task OnlyOurProxy_MaySayWhoIsAsking(string caller, string seen)
    {
        using var app = factory.WithWebHostBuilder(b => b.UseSetting("Proxy:TrustedNetwork", "172.31.25.0/24"));
        var options = app.Services.GetRequiredService<IOptions<ForwardedHeadersOptions>>();
        var middleware = new ForwardedHeadersMiddleware(_ => Task.CompletedTask, NullLoggerFactory.Instance, options);
        var context = new DefaultHttpContext();
        context.Connection.RemoteIpAddress = IPAddress.Parse(caller);
        context.Request.Headers["X-Forwarded-For"] = "203.0.113.7";

        await middleware.Invoke(context);

        Assert.Equal(seen, context.Connection.RemoteIpAddress.ToString());
    }
}
