static int MaxTests(double wrong, double allowed)
{
    int tests = 0;
    double green = 1;
    while (1 - green * (1 - wrong) <= allowed)
    {
        green *= 1 - wrong;
        tests++;
    }
    return tests;
}

Console.WriteLine(MaxTests(0.01, 0.05));
