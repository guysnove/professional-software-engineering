using System.Diagnostics.Metrics;

namespace TaskFlow.Tests;

// Each test gets a counter of its own. Otherwise, tests that run at the same moment would count for each other.
public sealed class TestMeters : IMeterFactory
{
    private readonly List<Meter> _meters = [];

    public Meter Create(MeterOptions options)
    {
        options.Scope = this;
        var meter = new Meter(options);
        _meters.Add(meter);
        return meter;
    }

    public void Dispose() => _meters.ForEach(m => m.Dispose());
}

// Writes down what a meter measures: “taskflow.emails outcome=sent 1”.
public sealed class Notebook : IDisposable
{
    private readonly MeterListener _listener = new();
    private readonly List<string> _lines = [];

    public Notebook(object scope)
    {
        _listener.InstrumentPublished = (instrument, listener) =>
        {
            if (instrument.Meter.Name == "TaskFlow" && ReferenceEquals(instrument.Meter.Scope, scope)) listener.EnableMeasurementEvents(instrument);
        };
        _listener.SetMeasurementEventCallback<long>((i, n, tags, _) => Write(i, n, tags));
        _listener.SetMeasurementEventCallback<int>((i, n, tags, _) => Write(i, n, tags));
        _listener.SetMeasurementEventCallback<double>((i, _, tags, _) => Write(i, 0, tags));            // the time is different each time
        _listener.Start();
    }

    public List<string> Lines { get { lock (_lines) return [.. _lines]; } }

    private void Write(Instrument instrument, long number, ReadOnlySpan<KeyValuePair<string, object?>> tags)
    {
        string text = instrument.Name + string.Concat(tags.ToArray().Select(t => $" {t.Key}={t.Value}")) + (number == 0 ? "" : $" {number}");
        lock (_lines) _lines.Add(text);
    }

    public void Dispose() => _listener.Dispose();
}
