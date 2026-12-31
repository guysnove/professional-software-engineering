double d = (15 + 7.3 * 2.5) * 0.9 + 11 * 0.25;
decimal m = (15 + 7.3m * 2.5m) * 0.9m + 11 * 0.25m;
Console.WriteLine($"as double:  {d:G17} is rounded to {Math.Round(d, 2)}");
Console.WriteLine($"as decimal: {m} is rounded to {Math.Round(m, 2)}");
