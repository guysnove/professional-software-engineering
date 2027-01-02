static decimal Fee(DateOnly due, DateOnly today)
{
    int days = 0;
    for (var day = due.AddDays(1); day <= today; day = day.AddDays(1))
        if (day.DayOfWeek != DayOfWeek.Sunday) days++;
    return Math.Min(days * 0.50m, 10m);
}

Console.WriteLine(Fee(new DateOnly(2026, 11, 20), new DateOnly(2026, 11, 23)));
