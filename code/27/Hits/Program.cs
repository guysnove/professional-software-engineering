static int Hits(string[] requests, int room)
{
    var notes = new List<string>();                 // the one that was used last is at the end
    int hits = 0;
    foreach (string r in requests)
    {
        if (notes.Remove(r)) hits++;
        else if (notes.Count == room) notes.RemoveAt(0);
        notes.Add(r);
    }
    return hits;
}

Console.WriteLine(Hits(["a", "b", "a", "c", "a", "b"], 2));
