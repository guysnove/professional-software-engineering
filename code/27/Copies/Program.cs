static int Copies(int people, double pagesPerMinute, double peak, double oneCopyPerSecond)
{
    double needed = people * pagesPerMinute / 60 * peak;
    return (int)Math.Ceiling(needed / (oneCopyPerSecond * 0.6)) + 1;
}

Console.WriteLine(Copies(2000, 4, 3, 200));
