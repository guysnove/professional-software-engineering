static double Warm(double[] runs)
{
    int start = 0;
    while (start < runs.Length - 1 && Math.Abs(runs[start + 1] - runs[start]) > runs[start] * 0.1) start++;
    return Math.Round(runs.Skip(start).Average(), 1);
}

Console.WriteLine(Warm([59.2, 115.2, 186.3, 177.3]));
