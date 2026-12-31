var next = new Dictionary<string, List<string>>
{
    ["design"] = ["build"],
    ["build"] = ["test", "docs"],
    ["test"] = ["deploy"],
    ["docs"] = ["deploy"],
    ["deploy"] = [],
};

Console.WriteLine(Show(ShortestPath(next, "design", "deploy")));
Console.WriteLine(Show(ShortestPath(next, "deploy", "design")));

static List<string>? ShortestPath(Dictionary<string, List<string>> next, string start, string goal)
{
    var cameFrom = new Dictionary<string, string> { [start] = start };   // also: what was seen
    var queue = new Queue<string>([start]);
    while (queue.Count > 0)
    {
        string node = queue.Dequeue();
        if (node == goal)
        {
            var path = new List<string> { node };
            while (node != start) { node = cameFrom[node]; path.Add(node); }
            path.Reverse();
            return path;
        }
        foreach (string neighbor in next[node])
            if (cameFrom.TryAdd(neighbor, node)) queue.Enqueue(neighbor);
    }
    return null;                                                         // cannot be reached
}

static string Show(List<string>? path) => path is null ? "no path" : string.Join(" -> ", path);
