static List<int> Pauses(int count, Random random)
{
    var pauses = new List<int>();
    int pause = 100;
    for (int i = 0; i < count; i++)
    {
        pauses.Add(pause + random.Next(pause / 2 + 1));
        pause = Math.Min(pause * 2, 2000);
    }
    return pauses;
}

Console.WriteLine(string.Join(", ", Pauses(4, new Random(1))));
