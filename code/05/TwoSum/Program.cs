static bool HasPair(int[] prices, int total)
{
    var seen = new HashSet<int>();
    foreach (int price in prices)
    {
        if (seen.Contains(total - price)) return true;
        seen.Add(price);
    }
    return false;
}

Console.WriteLine(HasPair([5, 20, 12, 8], 20));
