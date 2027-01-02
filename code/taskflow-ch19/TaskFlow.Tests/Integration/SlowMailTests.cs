using System.Diagnostics;
using System.Net;
using System.Net.Mail;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;
using TaskFlow.Notifications;
using TaskFlow.Settings;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 16: a click must not wait for the mail server.
public class SlowMailTests
{
    [Fact, Trait("Req", "NFR-SPEED-3")]
    public Task Finishing_DoesNotWait_IfTheMailServerIsDown() => MeasureAsync(new MailServer { IsDown = true });

    [Fact, Trait("Req", "NFR-SPEED-3")]
    public Task Finishing_DoesNotWait_IfTheMailServerIsSlow() => MeasureAsync(new MailServer { Takes = TimeSpan.FromSeconds(3) });

    private static async Task MeasureAsync(MailServer server)
    {
        await using var app = new AppWith(server);
        var ana = await ApiClient.SignedInAsync(app);
        await ana.PostAsync("/notifications/email", new FormUrlEncodedContent(new Dictionary<string, string>
        {
            ["byEmail"] = "true",
            ["__RequestVerificationToken"] = await Browser.TokenFromAsync(ana, "/notifications"),
        }));
        int text = await ApiClient.AddTaskAsync(ana, "Write text"), print = await ApiClient.AddTaskAsync(ana, "Print flyers");
        await ana.PostAsync($"/tasks/{print}/dependencies", new FormUrlEncodedContent(new Dictionary<string, string>
        {
            ["blockerId"] = text.ToString(System.Globalization.CultureInfo.InvariantCulture),
            ["__RequestVerificationToken"] = await Browser.TokenFromAsync(ana, $"/tasks/{print}"),
        }));

        var clock = Stopwatch.StartNew();
        var response = await ApiClient.PostAsync(ana, $"/api/tasks/{text}/done", new { });
        clock.Stop();

        Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);
        Assert.True(clock.Elapsed < TimeSpan.FromSeconds(1), $"The click took {clock.Elapsed.TotalSeconds:0.0} seconds.");
    }

    // The real app with the real retries, and only the mail server is played by us.
    private sealed class AppWith(MailServer server) : TaskFlowFactory
    {
        protected override void ConfigureWebHost(IWebHostBuilder builder)
        {
            base.ConfigureWebHost(builder);
            builder.ConfigureTestServices(services => services.AddSingleton<IEmailSender>(sp => new RetryingEmailSender(
                server, sp.GetRequiredService<IOptions<EmailOptions>>(), NullLogger<RetryingEmailSender>.Instance)));
        }
    }

    private sealed class MailServer : IEmailSender
    {
        public bool IsDown { get; init; }
        public TimeSpan Takes { get; init; }

        public async Task SendAsync(string address, string subject, string body, CancellationToken cancel = default)
        {
            if (IsDown) throw new SmtpException("Connection refused");
            await Task.Delay(Takes, cancel);
        }
    }
}
