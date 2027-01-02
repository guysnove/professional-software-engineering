using System.Diagnostics.Metrics;

namespace TaskFlow.Measuring;

// Book 2, chapter 29: what TaskFlow counts about itself. Counting is an addition in the memory, so it costs almost nothing.
// Whoever wants the numbers fetches them: `dotnet-counters`, or a collector (see docs/operations.md, where each name is explained).
public sealed class TaskFlowNumbers
{
    public const string Name = "TaskFlow";

    private readonly Counter<long> _completed, _emails;
    private readonly Histogram<double> _emailSeconds;
    private readonly Histogram<int> _queries;

    public TaskFlowNumbers(IMeterFactory meters)
    {
        var meter = meters.Create(Name);
        _completed = meter.CreateCounter<long>("taskflow.tasks.completed", "{task}", "Tasks that were marked as done");
        _emails = meter.CreateCounter<long>("taskflow.emails", "{try}", "Tries to send an e-mail, by outcome");
        _emailSeconds = meter.CreateHistogram<double>("taskflow.email.duration", "s", "How long one try took");
        _queries = meter.CreateHistogram<int>("taskflow.request.queries", "{query}", "How many queries one request needed");
    }

    public void TaskCompleted() => _completed.Add(1);

    // outcome: sent, failed or given_up. Never an address: each different value is a row of its own, and it would be a list of our users.
    public void EmailTried(string outcome, TimeSpan took)
    {
        _emails.Add(1, new KeyValuePair<string, object?>("outcome", outcome));
        _emailSeconds.Record(took.TotalSeconds, new KeyValuePair<string, object?>("outcome", outcome));
    }

    public void RequestNeeded(int queries) => _queries.Record(queries);
}
