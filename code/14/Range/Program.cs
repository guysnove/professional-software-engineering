int[] days = [3, 8, 8, 15, 20, 31];
Console.WriteLine($"{CountBefore(days, 8)} {CountBefore(days, 9)} {CountBefore(days, 100)}");

static int CountBefore(int[] sorted, int day)
{
    int low = 0, high = sorted.Length;
    while (low < high)
    {
        int middle = (low + high) / 2;
        if (sorted[middle] < day) low = middle + 1; else high = middle;
    }
    return low;
}
