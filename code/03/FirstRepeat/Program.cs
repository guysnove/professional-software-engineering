static int FirstRepeat(int[] ids)
{
    var seen = new HashSet<int>();
    foreach (int id in ids)
    {
        if (!seen.Add(id)) return id;
    }
    return -1;
}

Console.WriteLine(FirstRepeat([5, 3, 8, 3, 5]));
