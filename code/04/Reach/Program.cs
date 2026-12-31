static int Affected(Dictionary<string, string[]> usedBy, string broken)
{
    var seen = new HashSet<string> { broken };
    var queue = new Queue<string>([broken]);
    while (queue.Count > 0)
    {
        foreach (string user in usedBy.GetValueOrDefault(queue.Dequeue(), []))
        {
            if (seen.Add(user)) queue.Enqueue(user);
        }
    }
    return seen.Count - 1;
}

var usedBy = new Dictionary<string, string[]>
{
    ["pad"] = ["lines", "table"],
    ["lines"] = ["app"],
    ["table"] = ["app"],
};
Console.WriteLine(Affected(usedBy, "pad"));
