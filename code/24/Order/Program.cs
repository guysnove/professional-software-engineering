// Each check: how many minutes it takes, and how often it finds something, out of 100 changes.
var checks = new Check[]
{
    new("whole journeys in a browser", 6.0, 5),
    new("large tests", 2.0, 10),
    new("formatting", 0.2, 15),
    new("small tests", 0.3, 20),
    new("build", 0.5, 10),
};

Console.WriteLine($"As they came:        {Waiting(checks):0.0} minutes");
Console.WriteLine($"From quick to slow:  {Waiting(checks.OrderBy(c => c.Minutes)):0.0} minutes");

// How long you wait on average until the first red one, if the change is a bad one.
static double Waiting(IEnumerable<Check> order)
{
    double clock = 0, sum = 0, found = 0;
    foreach (var c in order)
    {
        clock += c.Minutes;
        sum += clock * c.Finds;
        found += c.Finds;
    }
    return sum / found;
}

record Check(string Name, double Minutes, int Finds);
