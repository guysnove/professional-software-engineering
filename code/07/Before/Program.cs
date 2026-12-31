List<Job> jobs =
[
    new("Send invoices", "High", new(2026, 11, 16), false),
    new("Logo for Acme", "Medium", new(2026, 11, 18), false),
    new("Book the venue", "Low", new(2026, 11, 17), false),
    new("Brochure", "High", new(2026, 11, 19), false),
    new("Client notes", "Medium", null, false),
    new("Old report", "Medium", new(2026, 11, 13), true),
];
Console.Write(Make(jobs, new DateOnly(2026, 11, 18), true));

static string Make(List<Job> l, DateOnly d, bool b)
{
    string s = "";
    var l2 = new List<Job>();
    foreach (var t in l)
    {
        if (t.Done == false || b == true)
        {
            l2.Add(t);
        }
    }
    if (l2.Count == 0)
    {
        return "Nothing to do. Enjoy your day!\n";
    }
    // sort by priority
    l2.Sort((x, y) =>
    {
        int a = x.Priority == "High" ? 0 : x.Priority == "Medium" ? 1 : 2;
        int c = y.Priority == "High" ? 0 : y.Priority == "Medium" ? 1 : 2;
        if (a != c) return a - c;
        return string.CompareOrdinal(x.Title, y.Title);
    });
    var od = new List<Job>();
    foreach (var t in l2)
    {
        if (t.Due != null && !t.Done)
        {
            if (t.Due.Value < d) od.Add(t);
        }
    }
    if (od.Count > 0)
    {
        s = s + "OVERDUE (" + od.Count + ")\n";
        foreach (var t in od)
        {
            var n = d.DayNumber - t.Due!.Value.DayNumber;
            s = s + "  ! " + t.Title + " (" + t.Priority.ToLower() + ", " + n + (n == 1 ? " day" : " days") + " late)\n";
        }
    }
    var ds = new List<Job>();
    foreach (var t in l2)
    {
        if (t.Due != null && !t.Done)
        {
            if (t.Due.Value >= d && t.Due.Value <= d.AddDays(2)) ds.Add(t);
        }
    }
    if (ds.Count > 0)
    {
        s = s + "DUE SOON (" + ds.Count + ")\n";
        foreach (var t in ds)
        {
            var n = t.Due!.Value.DayNumber - d.DayNumber;
            s = s + "  - " + t.Title + " (" + t.Priority.ToLower() + ", " + (n == 0 ? "today" : n == 1 ? "tomorrow" : "in " + n + " days") + ")\n";
        }
    }
    int o = 0;
    foreach (var t in l2)
    {
        if (!od.Contains(t) && !ds.Contains(t) && !t.Done) o++;
    }
    if (o > 0) s = s + o + " other open " + (o == 1 ? "task" : "tasks") + ".\n";
    if (b)
    {
        int dn = 0;
        foreach (var t in l2) if (t.Done) dn++;
        if (dn > 0) s = s + dn + " done.\n";
    }
    return s;
}

record Job(string Title, string Priority, DateOnly? Due, bool Done);
