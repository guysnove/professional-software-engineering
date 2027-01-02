using Microsoft.Extensions.Diagnostics.HealthChecks;
using TaskFlow.Notifications;

namespace TaskFlow.Monitoring;

// Book 2, chapter 29: do the e-mails get out? Degraded, and not Unhealthy: TaskFlow is working, and a restart repairs no mail server.
public class OutboxCheck(IGivenUpEmails emails) : IHealthCheck
{
    public async Task<HealthCheckResult> CheckHealthAsync(HealthCheckContext context, CancellationToken cancellationToken = default)
    {
        var state = await emails.StateAsync(cancellationToken);
        string text = $"{state.Waiting} waiting, {state.GivenUpToday} given up in the last 24 hours, {state.Overdue} overdue";
        return state.GivenUpToday + state.Overdue > 0 ? HealthCheckResult.Degraded(text) : HealthCheckResult.Healthy(text);
    }
}
