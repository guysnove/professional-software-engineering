static (List<int> Items, int Number, int Last) Page(List<int> all, int number, int size)
{
    int last = Math.Max(1, (all.Count + size - 1) / size);
    number = Math.Clamp(number, 1, last);
    return (all.Skip((number - 1) * size).Take(size).ToList(), number, last);
}

Console.WriteLine(Page([.. Enumerable.Range(1, 120)], 3, 50).Items.Count);
