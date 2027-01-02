static int? Next(bool[] healthy, int last)
{
    for (int i = 1; i <= healthy.Length; i++)
    {
        int candidate = (last + i) % healthy.Length;
        if (healthy[candidate]) return candidate;
    }
    return null;
}

Console.WriteLine(Next([true, false, true], 0));
