static int Sprints(int left, int[] finished)
{
    int sprints = 0;
    while (left > 0)
    {
        left -= finished[sprints % finished.Length];
        sprints++;
    }
    return sprints;
}

Console.WriteLine(Sprints(47, [13, 18, 9]));
