int[] numbers = [38, 27, 43, 3, 9, 82, 10, 5];
Console.WriteLine("by insertion: " + string.Join(" ", InsertionSort(numbers)));
Console.WriteLine("by merging:   " + string.Join(" ", MergeSort(numbers)));

static int[] InsertionSort(int[] items)
{
    int[] a = [.. items];                                    // a copy, so the caller keeps its order
    for (int i = 1; i < a.Length; i++)
    {
        int value = a[i], j = i - 1;
        while (j >= 0 && a[j] > value) { a[j + 1] = a[j]; j--; }   // make room
        a[j + 1] = value;
    }
    return a;
}

static int[] MergeSort(int[] items)
{
    if (items.Length <= 1) return items;                     // one item is sorted already
    int mid = items.Length / 2;
    int[] left = MergeSort(items[..mid]), right = MergeSort(items[mid..]);

    var merged = new int[items.Length];
    int l = 0, r = 0;
    for (int k = 0; k < merged.Length; k++)
    {
        bool takeLeft = r == right.Length || l < left.Length && left[l] <= right[r];
        merged[k] = takeLeft ? left[l++] : right[r++];
    }
    return merged;
}
