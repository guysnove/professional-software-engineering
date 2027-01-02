static List<string> StartOrder(Dictionary<string, string[]> needs)
{
    var order = new List<string>();
    while (order.Count < needs.Count)
    {
        string? next = needs.Keys.Order().FirstOrDefault(s => !order.Contains(s) && needs[s].All(order.Contains));
        if (next is null) return [];
        order.Add(next);
    }
    return order;
}

Console.WriteLine(string.Join(", ", StartOrder(new() { ["proxy"] = ["app"], ["app"] = ["db"], ["db"] = [] })));
