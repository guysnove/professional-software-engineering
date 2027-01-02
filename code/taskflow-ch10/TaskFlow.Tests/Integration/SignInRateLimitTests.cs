using System.Net;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 6: the report of tools/trace.cs showed that NFR-SEC-4 had no test.
// TaskFlowFactory raises the sign-in limit to 1000 for the other tests; this one puts the real limit back.
public class RealSignInLimitFactory : TaskFlowFactory
{
    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        base.ConfigureWebHost(builder);
        builder.UseSetting("RateLimits:SignInPerMinute", "5");
    }
}

[Trait("Req", "NFR-SEC-4")]
public class SignInRateLimitTests : IClassFixture<RealSignInLimitFactory>
{
    private readonly RealSignInLimitFactory _factory;
    public SignInRateLimitTests(RealSignInLimitFactory factory) => _factory = factory;

    [Fact]
    public async Task SixthSignInTry_WithinAMinute_Gets429()
    {
        var browser = _factory.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false });
        var codes = new List<HttpStatusCode>();
        for (int i = 0; i < 6; i++)
        {
            string token = await Browser.TokenFromAsync(browser, "/account/signin");    // GET isn't limited
            var response = await browser.PostAsync("/account/signin", new FormUrlEncodedContent(new Dictionary<string, string>
            {
                ["Email"] = "nobody@example.com",
                ["Password"] = "wrong-password",
                ["__RequestVerificationToken"] = token,
            }));
            codes.Add(response.StatusCode);
        }
        Assert.All(codes.Take(5), c => Assert.NotEqual(HttpStatusCode.TooManyRequests, c));
        Assert.Equal(HttpStatusCode.TooManyRequests, codes[5]);
    }
}
