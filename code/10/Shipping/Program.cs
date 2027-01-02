var ways = new Dictionary<string, Func<decimal, decimal>>
{
    ["pickup"] = weight => 0,
    ["post"] = weight => 4 + weight * 0.5m,
    ["courier"] = weight => Math.Max(12, weight * 2),
};
Console.WriteLine(Price("post", 10));

decimal Price(string way, decimal weight) =>
    ways.TryGetValue(way, out var calculate) ? calculate(weight) : throw new ArgumentException($"Unknown way: {way}");
