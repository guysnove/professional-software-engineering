static double Percentile(List<double> times, int p)
{
    var sorted = times.Order().ToList();
    return sorted[Math.Max(0, (int)Math.Ceiling(sorted.Count * p / 100.0) - 1)];
}

Console.WriteLine(Percentile([30, 10, 20, 40], 50));
