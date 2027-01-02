static List<string> Fill(List<(string Title, int Size)> backlog, int room)
{
    var sprint = new List<string>();
    foreach (var (title, size) in backlog)
        if (size <= room)
        {
            sprint.Add(title);
            room -= size;
        }
    return sprint;
}

Console.WriteLine(string.Join(", ", Fill([("a", 5), ("b", 8), ("c", 3)], 10)));
