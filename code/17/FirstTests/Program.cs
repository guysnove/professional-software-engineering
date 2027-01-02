Test("nine pens cost the full price", () =>
{
    var shop = new Shop();                                // prepare
    decimal price = shop.Price(count: 9, each: 1.00m);    // do one thing
    Equal(9.00m, price);                                  // check
});

Test("ten pens are 10 percent cheaper", () => Equal(9.00m, new Shop().Price(10, 1.00m)));
Test("eleven pens are, too", () => Equal(9.90m, new Shop().Price(11, 1.00m)));
Test("no pens cost nothing", () => Equal(0m, new Shop().Price(0, 1.00m)));

static void Equal<T>(T expected, T actual)
{
    if (!Equals(expected, actual)) throw new Exception($"expected {expected}, but got {actual}");
}

static void Test(string name, Action test)
{
    try { test(); Console.WriteLine($"green  {name}"); }
    catch (Exception e) { Console.WriteLine($"RED    {name}: {e.Message}"); }
}

class Shop
{
    // From 10 pieces on, 10 percent off.
    public decimal Price(int count, decimal each) => count * each * (count > 10 ? 0.90m : 1m);
}
