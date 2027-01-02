using System.Net;
using Microsoft.AspNetCore.Mvc.Testing;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 11: written before the query of this page was moved.
[Trait("Req", "FR-ACC-3")]
public class AdminPageTests
{
    [Fact]
    public async Task OnlyTheAdministrator_SeesTheAccounts()
    {
        using var factory = new TaskFlowFactory();                          // its own database: Ana must be the first user
        var options = new WebApplicationFactoryClientOptions { AllowAutoRedirect = false };
        HttpClient ana = factory.CreateClient(options), ben = factory.CreateClient(options);
        await Browser.RegisterAsync(ana, "ana@example.com", "Ana");
        await Browser.RegisterAsync(ben, "ben@example.com", "Ben");

        string page = await ana.GetStringAsync("/admin/users");
        Assert.Contains("ana@example.com", page);
        Assert.Contains("ben@example.com", page);

        var refused = await ben.GetAsync("/admin/users");
        Assert.Equal(HttpStatusCode.Redirect, refused.StatusCode);
        Assert.Contains("/account/denied", refused.Headers.Location!.ToString());
    }
}
