Test("the first half hour is free", () => Equal(0, Fee(30)));
Test("one minute more costs the first hour", () => Equal(2, Fee(31)));
Test("each started hour counts", () => Equal(6, Fee(121)));
Test("a full hour is not a started second one", () => Equal(2, Fee(60)));
Test("a day costs at most 12", () => Equal(12, Fee(10 * 60)));

static int Fee(int minutes)
{
    if (minutes <= Free) return 0;
    return Math.Min(StartedHours(minutes) * PerHour, PerDay);
}

static int StartedHours(int minutes) => (minutes + 59) / 60;

static void Equal(int expected, int actual)
{
    if (expected != actual) throw new Exception($"expected {expected}, but got {actual}");
}

static void Test(string name, Action test)
{
    try { test(); Console.WriteLine($"green  {name}"); }
    catch (Exception e) { Console.WriteLine($"RED    {name}: {e.Message}"); }
}

partial class Program
{
    private const int Free = 30, PerHour = 2, PerDay = 12;
}
