static string GrowthOf(double ratio)
{
    if (ratio < 1.5) return "constant or logarithmic";
    if (ratio < 3) return "linear or n log n";
    if (ratio < 6) return "quadratic";
    return "faster than quadratic";
}

Console.WriteLine(GrowthOf(3.9));
