static int BestDays(int[] sales, int days)
{
    int sum = 0;
    for (int i = 0; i < days; i++) sum += sales[i];
    int best = sum;
    for (int i = days; i < sales.Length; i++)
    {
        sum += sales[i] - sales[i - days];
        if (sum > best) best = sum;
    }
    return best;
}

Console.WriteLine(BestDays([3, 1, 4, 1, 5, 9, 2], 3));
