Job[] jobs =
[
    new("Write report", 4, 8),
    new("Fix login bug", 2, 3),
    new("Reply to client", 1, 6),
    new("Prepare demo", 3, 7),
];

Show("As they came in", jobs);
Show("Shortest first", jobs.OrderBy(j => j.Hours).ThenBy(j => j.Deadline));
Show("Earliest deadline first", jobs.OrderBy(j => j.Deadline).ThenBy(j => j.Hours));

// Do the jobs one after another, in the given order.
static List<Slot> Plan(IEnumerable<Job> ordered)
{
    var plan = new List<Slot>();
    int now = 0;
    foreach (var job in ordered)
    {
        plan.Add(new Slot(job, now, now + job.Hours));
        now += job.Hours;
    }
    return plan;
}

// An empty plan is not late. (Max of an empty list throws an exception.)
static int WorstLateness(List<Slot> plan) =>
    plan.Count == 0 ? 0 : plan.Max(s => Math.Max(0, s.End - s.Job.Deadline));

static void Show(string title, IEnumerable<Job> ordered)
{
    var plan = Plan(ordered);
    Console.WriteLine($"{title}: {plan.Count(s => s.Late)} late, the worst by {WorstLateness(plan)} hours");
    foreach (var s in plan)
        Console.WriteLine($"  hour {s.Start,2} to {s.End,2}  {s.Job.Name,-16} due at {s.Job.Deadline}  {(s.Late ? "LATE" : "")}".TrimEnd());
}

// Hours count from now: a deadline of 6 means "in 6 hours".
record Job(string Name, int Hours, int Deadline);
record Slot(Job Job, int Start, int End) { public bool Late => End > Job.Deadline; }
