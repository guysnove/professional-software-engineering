static int Differences(Func<int, int> before, Func<int, int> now, int[] inputs)
{
    int count = 0;
    foreach (int x in inputs)
    {
        if (before(x) != now(x)) count++;
    }
    return count;
}

Console.WriteLine(Differences(x => x * 2, x => x + x, [1, 2, 3]));
