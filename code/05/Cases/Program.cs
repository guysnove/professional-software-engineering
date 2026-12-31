int[] numbers = [.. Enumerable.Range(1, 1_000)];
Console.WriteLine($"search: best {Looks(numbers, 1)}, average {numbers.Average(x => Looks(numbers, x))}, worst {Looks(numbers, -1)}");

int[] sorted = [.. numbers], back = [.. numbers.Reverse()], mixed = [.. numbers];
new Random(4).Shuffle(mixed);
Console.WriteLine($"insertion sort: sorted {Moves(sorted):N0}, mixed {Moves(mixed):N0}, backwards {Moves(back):N0} moves");

static int Looks(int[] items, int wanted)
{
    for (int i = 0; i < items.Length; i++)
        if (items[i] == wanted) return i + 1;
    return items.Length;
}

static long Moves(int[] items)
{
    long moves = 0;
    for (int i = 1; i < items.Length; i++)
    {
        int value = items[i], j = i - 1;
        while (j >= 0 && items[j] > value) { items[j + 1] = items[j]; j--; moves++; }
        items[j + 1] = value;
    }
    return moves;
}
