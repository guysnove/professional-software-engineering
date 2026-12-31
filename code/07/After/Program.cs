using System.Text;

List<Job> jobs =
[
    new("Send invoices", "High", new(2026, 11, 16), false),
    new("Logo for Acme", "Medium", new(2026, 11, 18), false),
    new("Book the venue", "Low", new(2026, 11, 17), false),
    new("Brochure", "High", new(2026, 11, 19), false),
    new("Client notes", "Medium", null, false),
    new("Old report", "Medium", new(2026, 11, 13), true),
];
Console.Write(DailySummary.Write(jobs, new DateOnly(2026, 11, 18), includeDone: true));

static class DailySummary
{
    private const int DueSoonDays = 2;

    public static string Write(List<Job> jobs, DateOnly today, bool includeDone)
    {
        var shown = jobs.Where(j => includeDone || !j.Done)
                        .OrderBy(j => Rank(j.Priority)).ThenBy(j => j.Title, StringComparer.Ordinal).ToList();
        if (shown.Count == 0) return "Nothing to do. Enjoy your day!\n";

        var open = shown.Where(j => !j.Done).ToList();
        var overdue = open.Where(j => j.Due < today).ToList();
        var dueSoon = open.Where(j => j.Due >= today && j.Due <= today.AddDays(DueSoonDays)).ToList();
        int other = open.Count - overdue.Count - dueSoon.Count;
        int done = shown.Count - open.Count;

        var text = new StringBuilder();
        AddSection(text, "OVERDUE", overdue, j => $"! {Describe(j, DaysLate(j, today))}");
        AddSection(text, "DUE SOON", dueSoon, j => $"- {Describe(j, WhenDue(j, today))}");
        if (other > 0) text.Append($"{Count(other, "other open task")}.\n");
        if (done > 0) text.Append($"{done} done.\n");
        return text.ToString();
    }

    private static void AddSection(StringBuilder text, string heading, List<Job> jobs, Func<Job, string> line)
    {
        if (jobs.Count == 0) return;
        text.Append($"{heading} ({jobs.Count})\n");
        foreach (var job in jobs) text.Append($"  {line(job)}\n");
    }

    private static string Describe(Job job, string when) => $"{job.Title} ({job.Priority.ToLower()}, {when})";

    private static string DaysLate(Job job, DateOnly today) => Count(today.DayNumber - job.Due!.Value.DayNumber, "day") + " late";

    private static string WhenDue(Job job, DateOnly today) => (job.Due!.Value.DayNumber - today.DayNumber) switch
    {
        0 => "today",
        1 => "tomorrow",
        int days => $"in {days} days",
    };

    private static int Rank(string priority) => priority switch { "High" => 0, "Medium" => 1, _ => 2 };

    private static string Count(int n, string word) => n == 1 ? $"1 {word}" : $"{n} {word}s";
}

record Job(string Title, string Priority, DateOnly? Due, bool Done);
