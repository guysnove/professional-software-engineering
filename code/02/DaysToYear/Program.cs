// The loop from the Zune's clock, written in C#. Day 1 is January 1, 1980.
// The limit of 1,000 rounds is ours. The music player had none.
Console.WriteLine($"December 30, 2008: {YearOf(10592)}");
Console.WriteLine($"December 31, 2008: {YearOf(10593)}");
Console.WriteLine($"January 1, 2009:   {YearOf(10594)}");

static string YearOf(int days)
{
    int year = 1980, rounds = 0;
    while (days > 365)
    {
        rounds++;
        if (rounds > 1000) return $"STUCK with year = {year} and days = {days}";
        if (DateTime.IsLeapYear(year))
        {
            if (days > 366)
            {
                days -= 366;
                year += 1;
            }
        }
        else
        {
            days -= 365;
            year += 1;
        }
    }
    return $"day {days} of {year}";
}
