using System.Security.Cryptography;
using System.Text;
using Microsoft.AspNetCore.Diagnostics.HealthChecks;
using OpenTelemetry.Metrics;
using OpenTelemetry.Trace;
using TaskFlow.Measuring;

namespace TaskFlow.Monitoring;

// Book 2, chapter 29: everything that TaskFlow tells those who look after it.
public static class MonitoringSetup
{
    public const string Details = "details", KeyHeader = "X-Monitoring-Key";

    public static IServiceCollection AddTaskFlowMonitoring(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddHealthChecks().AddCheck<OutboxCheck>("outbox", tags: [Details]);

        // Where the numbers and traces go is a setting, and not code. Without an address, nothing is sent.
        if (configuration["OTEL_EXPORTER_OTLP_ENDPOINT"] is { Length: > 0 })
        {
            services.AddOpenTelemetry()
                .WithMetrics(m => m.AddMeter(TaskFlowNumbers.Name, "Microsoft.AspNetCore.Hosting").AddOtlpExporter())
                .WithTracing(t => t.AddAspNetCoreInstrumentation(o => o.Filter = c => !c.Request.Path.StartsWithSegments("/health")).AddOtlpExporter());
        }
        return services;
    }

    public static void MapTaskFlowHealth(this WebApplication app)
    {
        // For the script that delivers, and for whoever restarts TaskFlow: is it alive, and does it reach its database? Nothing else.
        app.MapHealthChecks("/health", new HealthCheckOptions { Predicate = check => !check.Tags.Contains(Details) }).AllowAnonymous();

        // For the guard: all checks, one by one. Only with the key from the settings. Without one, this page does not exist.
        string? key = app.Configuration["Monitoring:Key"];
        app.MapHealthChecks("/health/details", new HealthCheckOptions
        {
            ResponseWriter = (context, report) => context.Response.WriteAsJsonAsync(new
            {
                status = report.Status.ToString(),
                checks = report.Entries.ToDictionary(e => e.Key, e => new { status = e.Value.Status.ToString(), text = e.Value.Description }),
            }),
        }).AllowAnonymous().OnlyWithKey(key);
    }

    private static void OnlyWithKey(this IEndpointConventionBuilder endpoint, string? key) =>
        endpoint.Add(builder =>
        {
            var next = builder.RequestDelegate!;
            builder.RequestDelegate = context =>
            {
                if (key is { Length: > 0 } && SameKey(key, context.Request.Headers[KeyHeader].ToString())) return next(context);
                context.Response.StatusCode = StatusCodes.Status404NotFound;
                return Task.CompletedTask;
            };
        });

    // Takes the same time for each wrong key, so nobody can find it out letter by letter.
    private static bool SameKey(string a, string b) =>
        CryptographicOperations.FixedTimeEquals(SHA256.HashData(Encoding.UTF8.GetBytes(a)), SHA256.HashData(Encoding.UTF8.GetBytes(b)));
}
