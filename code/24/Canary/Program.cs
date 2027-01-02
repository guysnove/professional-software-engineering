static string Next(int oldCalls, int oldErrors, int newCalls, int newErrors)
{
    if (newCalls < 100) return "wait";
    double before = (double)oldErrors / oldCalls, now = (double)newErrors / newCalls;
    return now > before * 2 && now > 0.01 ? "back" : "on";
}

Console.WriteLine(Next(9900, 20, 100, 5));
