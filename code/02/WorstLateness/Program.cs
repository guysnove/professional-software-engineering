static int WorstLateness(int[] hours, int[] deadlines)
{
    int now = 0;
    int worst = 0;
    for (int i = 0; i < hours.Length; i++)
    {
        now += hours[i];
        worst = Math.Max(worst, now - deadlines[i]);
    }
    return worst;
}

Console.WriteLine(WorstLateness([4, 2, 1, 3], [8, 3, 6, 7]));
