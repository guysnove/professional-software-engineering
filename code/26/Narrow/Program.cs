static (string Place, int PerHour) Narrowest((string Place, int Hands, double Minutes)[] line)
{
    var n = line.MinBy(s => s.Hands / s.Minutes);
    return (n.Place, (int)(n.Hands * 60 / n.Minutes));
}

Console.WriteLine(Narrowest([("order", 1, 0.5), ("grill", 2, 4), ("pay", 1, 1)]));
