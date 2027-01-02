using Microsoft.AspNetCore.Mvc.Controllers;
using TaskFlow;
using TaskFlow.Data;
using TaskFlow.Middleware;
using TaskFlow.Monitoring;

// 1. The builder: configuration, logging and the list of services.
var builder = WebApplication.CreateBuilder(args);

// Book 2, chapter 30: not a web server this time, only a copy of the data.
if (args is ["--backup", var target])
{
    string folder = Backup.Run(builder.Configuration.GetConnectionString("TaskFlow")!, builder.Configuration["DataProtection:KeysPath"], target, DateTime.UtcNow);
    Console.WriteLine($"Saved: {folder}");
    return;
}

// Book 2, chapter 13: check the whole list of services at the start, in production too.
builder.Host.UseDefaultServiceProvider(options =>
{
    options.ValidateScopes = true;         // nothing may hold on to an object that lives shorter than itself
    options.ValidateOnBuild = true;        // each service can be built
});

// Each layer registers its own classes.
builder.Services.AddTaskFlowWeb(builder.Configuration);
builder.Services.AddTaskFlowApplication();
builder.Services.AddTaskFlowInfrastructure(builder.Configuration);
builder.Services.AddTaskFlowMonitoring(builder.Configuration);

// 2. Build the app: after this line, the list of services is fixed.
var app = builder.Build();

// Before the first request: create or update the database, and add sample tasks if empty.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<TaskFlowDbContext>();
    var time = scope.ServiceProvider.GetRequiredService<TimeProvider>();
    await SampleData.PrepareAsync(db, time, addSamples: app.Environment.IsDevelopment());   // Chapter 29: samples only in Development
}

// 3. The pipeline: middleware, in order.
app.UseForwardedHeaders();   // Chapter 29: first, so everything after sees the real client and scheme
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

app.UseMiddleware<RequestTimingMiddleware>();
app.UseMiddleware<SecurityHeadersMiddleware>();   // Chapter 27: CSP, nosniff, Referrer-Policy…

// Error status codes without a body: a program gets a problem document, and a person gets a friendly page (book 2, chapter 15).
app.UseWhen(context => context.Request.Path.StartsWithSegments("/api"), api => api.UseStatusCodePages());
app.UseWhen(context => !context.Request.Path.StartsWithSegments("/api"), pages => pages.UseStatusCodePagesWithReExecute("/status/{0}"));

app.UseHttpsRedirection();
app.UseRouting();
app.UseAuthentication();   // reads the cookie: who is this?        (Chapter 25)
app.UseAuthorization();    // may they use the chosen endpoint?
app.UseRateLimiter();      // Chapter 27: after routing, so each endpoint's policy is known

// 4. The endpoints: what can answer a request.
// CSS, JavaScript and images: everyone may download them, or the sign-in page has no styles.
app.MapStaticAssets().AllowAnonymous();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}")
    .WithStaticAssets();

app.MapTaskFlowHealth();   // /health and, with a key, /health/details (book 2, chapter 29)

// Development only: list the routes of every controller action.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi().AllowAnonymous();             // Chapter 26: /openapi/v1.json
    app.MapGet("/debug/routes", (EndpointDataSource source) =>
        string.Join("\n", source.Endpoints
            .OfType<RouteEndpoint>()
            .Where(e => e.Metadata.GetMetadata<ControllerActionDescriptor>() is not null)
            .Select(e => e.RoutePattern.RawText)
            .Distinct()
            .Order()));
}

// 5. Start listening for requests.
app.Run();
