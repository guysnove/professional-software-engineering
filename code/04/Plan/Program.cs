var arrows = new List<(string From, string To)>
{
    ("design", "build"), ("build", "test"), ("build", "docs"), ("test", "deploy"), ("docs", "deploy"),
};

Console.WriteLine(Show(Order(arrows)));
arrows.Add(("deploy", "build"));
Console.WriteLine(Show(Order(arrows)));

// An order in which everything comes after the things that it waits for.
static List<string>? Order(List<(string From, string To)> arrows)
{
    var waiting = new Dictionary<string, int>();             // how many things does it wait for?
    foreach (var (from, to) in arrows)
    {
        waiting.TryAdd(from, 0);
        waiting[to] = waiting.GetValueOrDefault(to) + 1;
    }
    var ready = new Queue<string>(waiting.Where(p => p.Value == 0).Select(p => p.Key));
    var order = new List<string>();
    while (ready.Count > 0)
    {
        string done = ready.Dequeue();
        order.Add(done);
        foreach (var (from, to) in arrows)
            if (from == done && --waiting[to] == 0) ready.Enqueue(to);
    }
    return order.Count == waiting.Count ? order : null;      // something is left: a circle
}

static string Show(List<string>? order) => order is null ? "no order is possible" : string.Join(", ", order);
