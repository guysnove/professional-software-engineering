static double? PauseAfter(int attempt, double first, double longest, int attempts)
{
    return attempt >= attempts ? null : Math.Min(longest, first * Math.Pow(2, attempt - 1));
}

Console.WriteLine(string.Join(" ", Enumerable.Range(1, 5).Select(a => PauseAfter(a, 30, 300, 8))));
