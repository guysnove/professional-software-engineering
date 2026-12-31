static int YearOf(int days)
{
    int year = 1980;
    while (days > DaysIn(year))
    {
        days -= DaysIn(year);
        year += 1;
    }
    return year;
}

static int DaysIn(int year) => DateTime.IsLeapYear(year) ? 366 : 365;

Console.WriteLine(YearOf(10593));
