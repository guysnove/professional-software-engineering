var shop = new Shop(() => new DateTime(2026, 11, 20, 10, 0, 0));
Console.WriteLine(shop.IsOpen());

class Shop(Func<DateTime> now)
{
    public bool IsOpen()
    {
        DateTime t = now();
        return t.DayOfWeek != DayOfWeek.Sunday && t.Hour >= 9 && t.Hour < 18;
    }
}
