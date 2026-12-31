int[] numbers = [.. Enumerable.Range(0, 1_000_000)];
Reverse(numbers); Reversed(numbers);                                    // the first call has extra costs

long before = GC.GetAllocatedBytesForCurrentThread();
Reverse(numbers);
long inPlace = GC.GetAllocatedBytesForCurrentThread() - before;

before = GC.GetAllocatedBytesForCurrentThread();
int[] copy = Reversed(numbers);
long withCopy = GC.GetAllocatedBytesForCurrentThread() - before;
Console.WriteLine($"in place: {inPlace:N0} bytes, with a copy: {withCopy:N0} bytes ({copy.Length:N0} numbers)");

static void Reverse(int[] items)                                        // O(1) extra room: two positions
{
    for (int i = 0, j = items.Length - 1; i < j; i++, j--) (items[i], items[j]) = (items[j], items[i]);
}

static int[] Reversed(int[] items)                                      // O(n) extra room: a second array
{
    var copy = new int[items.Length];
    for (int i = 0; i < items.Length; i++) copy[i] = items[items.Length - 1 - i];
    return copy;
}
