// 100 answers: 94 quick ones, 5 slow ones, and a very slow one. In milliseconds.
double[] times = [.. Enumerable.Repeat(10.0, 94), 400, 410, 420, 430, 440, 3000];

Console.WriteLine($"average  {times.Average(),5:0} ms");
foreach (int p in new[] { 50, 95, 99, 100 })
    Console.WriteLine($"p{p,-3}     {Percentile(times, p),5:0} ms");

// p95: 95 of 100 answers were at least this fast.
static double Percentile(double[] times, int p)
{
    var sorted = times.Order().ToArray();
    return sorted[(int)Math.Ceiling(sorted.Length * p / 100.0) - 1];
}
