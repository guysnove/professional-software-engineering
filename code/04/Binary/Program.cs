static int FirstAtLeast(int[] sorted, int wanted)
{
    int low = 0, high = sorted.Length;
    while (low < high)
    {
        int mid = low + (high - low) / 2;
        if (sorted[mid] < wanted) low = mid + 1; else high = mid;
    }
    return low;
}

Console.WriteLine(FirstAtLeast([10, 20, 30, 40], 25));
