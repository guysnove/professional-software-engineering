static int FirstBad(int count, Func<int, bool> works)
{
    int good = 0, bad = count;
    while (bad - good > 1)
    {
        int middle = (good + bad) / 2;
        if (works(middle)) good = middle; else bad = middle;
    }
    return bad;
}

Console.WriteLine(FirstBad(10, c => c < 7));
