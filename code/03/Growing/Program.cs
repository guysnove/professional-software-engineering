var numbers = new List<int>();
int last = numbers.Capacity;
Console.WriteLine($"empty list:   Count {numbers.Count,2}, Capacity {numbers.Capacity,2}");

for (int i = 1; i <= 40; i++)
{
    numbers.Add(i);
    if (numbers.Capacity != last)
    {
        Console.WriteLine($"after Add {i,2}: Count {numbers.Count,2}, Capacity {numbers.Capacity,2}");
        last = numbers.Capacity;
    }
}
