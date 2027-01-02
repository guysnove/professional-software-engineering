var stock = new Dictionary<string, int> { ["lamp"] = 2, ["pen"] = 10 };
Console.WriteLine($"{TryOrder(stock, [("pen", 3), ("lamp", 5)])} {stock["pen"]} {stock["lamp"]}");
Console.WriteLine($"{TryOrder(stock, [("pen", 3), ("lamp", 1)])} {stock["pen"]} {stock["lamp"]}");

static bool TryOrder(Dictionary<string, int> stock, (string Product, int Count)[] lines)
{
    var work = new Dictionary<string, int>(stock);
    foreach (var (product, count) in lines)
    {
        if (!work.TryGetValue(product, out int there) || there < count) return false;
        work[product] = there - count;
    }
    foreach (var (product, count) in work) stock[product] = count;
    return true;
}
