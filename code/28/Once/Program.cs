static List<string> Handle((string Id, string Text)[] deliveries, Func<string, bool> send)
{
    var done = new HashSet<string>();
    var sent = new List<string>();
    foreach (var (id, text) in deliveries)
        if (!done.Contains(id) && send(text))
        {
            done.Add(id);
            sent.Add(text);
        }
    return sent;
}

Console.WriteLine(string.Join(", ", Handle([("1", "a"), ("2", "b"), ("1", "a")], _ => true)));
