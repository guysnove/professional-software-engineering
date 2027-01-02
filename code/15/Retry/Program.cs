var shop = new Shop();
Console.WriteLine($"{shop.Order("pen")} {shop.Order("pen")}   orders: {shop.Count}   (sent twice, without a key)");

shop = new Shop();
Console.WriteLine($"{shop.Order("pen", "k-1")} {shop.Order("pen", "k-1")}   orders: {shop.Count}   (sent twice, with the same key)");
Console.WriteLine($"{shop.Order("horse", "k-1")}   orders: {shop.Count}   (another request with an old key)");

class Shop
{
    private readonly Dictionary<string, (string Request, string Answer)> _answers = [];
    public int Count { get; private set; }

    public string Order(string product, string? key = null)
    {
        if (key is not null && _answers.TryGetValue(key, out var old))
            return old.Request == product ? old.Answer : "422";      // the same request: the same answer
        string answer = $"201:/orders/{++Count}";
        if (key is not null) _answers[key] = (product, answer);
        return answer;
    }
}
