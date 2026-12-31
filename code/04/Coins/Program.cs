Console.WriteLine($"6 with coins 1, 3, 4: {Show(Fewest([1, 3, 4], 6))}");
Console.WriteLine($"63 with US coins:     {Show(Fewest([1, 5, 10, 25], 63))}");
Console.WriteLine($"3 with coins of 2:    {Show(Fewest([2], 3))}");
Console.WriteLine($"0 with coins 1, 3, 4: {Show(Fewest([1, 3, 4], 0))}");

static int? Fewest(int[] coins, int amount)
{
    var best = new int?[amount + 1];                         // null means: not possible
    best[0] = 0;
    for (int a = 1; a <= amount; a++)
    {
        foreach (int coin in coins)
        {
            if (coin > a || best[a - coin] is not int smaller) continue;
            if (best[a] is null || smaller + 1 < best[a]) best[a] = smaller + 1;
        }
    }
    return best[amount];
}

static string Show(int? n) => n?.ToString() ?? "not possible";
