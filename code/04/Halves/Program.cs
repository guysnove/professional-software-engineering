int[] sorted = [3, 8, 12, 19, 27, 31, 45, 52, 60, 77];
Check("first", 0, Find(sorted, 3));
Check("last", 9, Find(sorted, 77));
Check("in the middle", 5, Find(sorted, 31));
Check("between two values", -1, Find(sorted, 30));
Check("an empty array", -1, Find([], 5));

int low = 1_500_000_000, high = 2_000_000_000;
Console.WriteLine($"(low + high) / 2       = {(low + high) / 2}");
Console.WriteLine($"low + (high - low) / 2 = {low + (high - low) / 2}");

static int Find(int[] sorted, int wanted)
{
    int low = 0, high = sorted.Length - 1;
    while (low <= high)
    {
        int mid = low + (high - low) / 2;
        if (sorted[mid] == wanted) return mid;
        if (sorted[mid] < wanted) low = mid + 1; else high = mid - 1;
    }
    return -1;
}

static void Check(string what, object expected, object actual) =>
    Console.WriteLine($"{(expected.Equals(actual) ? "ok   " : "WRONG")} {what}: expected {expected}, got {actual}");
