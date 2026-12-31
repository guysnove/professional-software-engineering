// The task is due on November 16. We ask for the summary of November 11, five days before.
var due = new DateOnly(2026, 11, 16);
var day = new DateOnly(2026, 11, 11);

Console.WriteLine($"looks at the clock:  {DueSoonWithClock(due, day)}");
Console.WriteLine($"looks at the day:    {DueSoon(due, day)}");

static bool DueSoonWithClock(DateOnly due, DateOnly day) => due >= day && due <= Clock().AddDays(2);

static bool DueSoon(DateOnly due, DateOnly day) => due >= day && due <= day.AddDays(2);

// Stands for DateOnly.FromDateTime(DateTime.Now) on a computer where it is November 18.
static DateOnly Clock() => new(2026, 11, 18);
