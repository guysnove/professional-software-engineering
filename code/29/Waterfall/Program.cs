Span[] spans =
[
    new("shop: POST /orders", 0, 328),
    new("  shop: check the card", 4, 14),
    new("  shop: ask for the stock", 20, 306),
    new("    warehouse: GET /stock", 24, 300),
    new("      warehouse: query", 28, 292),
];

foreach (var s in spans)
{
    string bar = new string(' ', s.Start / 10) + new string('#', Math.Max(1, s.Length / 10));
    Console.WriteLine($"{s.Name,-28} {s.Length,4} ms  {bar}");
}

record Span(string Name, int Start, int Length);
