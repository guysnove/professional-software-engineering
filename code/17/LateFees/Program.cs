// The edge: here are the file, the clock and the screen. No rules.
string[] lines = ["Dune;2026-11-13", "Emma;2026-11-20", "Ulysses;2026-09-01"];      // really: File.ReadAllLines(...)
var today = new DateOnly(2026, 11, 20);                                              // really: the clock
foreach (var fee in LateFees.For(lines, today)) Console.WriteLine($"{fee.Title}: {fee.Days} days late, {fee.Amount:0.00}");

// The tests: no file, no waiting, no screen.
Console.WriteLine(LateFees.DaysLate(new(2026, 11, 20), new(2026, 11, 20)) == 0);     // due today is not late
Console.WriteLine(LateFees.DaysLate(new(2026, 11, 20), new(2026, 11, 23)) == 1);     // a weekend does not count
Console.WriteLine(LateFees.Amount(25) == 5.00m);                                     // exactly the upper limit
Console.WriteLine(LateFees.Amount(26) == 5.00m);                                     // and not more

record Fee(string Title, int Days, decimal Amount);

static class LateFees
{
    public static List<Fee> For(IEnumerable<string> lines, DateOnly today) => lines
        .Select(line => line.Split(';'))
        .Select(p => (Title: p[0], Days: DaysLate(DateOnly.Parse(p[1], System.Globalization.CultureInfo.InvariantCulture), today)))
        .Where(b => b.Days > 0)
        .Select(b => new Fee(b.Title, b.Days, Amount(b.Days)))
        .ToList();

    public static int DaysLate(DateOnly due, DateOnly today)
    {
        int days = 0;
        for (var day = due.AddDays(1); day <= today; day = day.AddDays(1))
            if (day.DayOfWeek is not (DayOfWeek.Saturday or DayOfWeek.Sunday)) days++;
        return days;
    }

    public static decimal Amount(int days) => Math.Min(days * 0.20m, 5.00m);
}
