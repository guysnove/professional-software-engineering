Test("1. nothing is checked", () => { Discount(100, member: true); });
Test("2. the same mistake twice", () => Equal(100 * 1.05m, Discount(100, member: true)));
Test("3. checks far too little", () => Equal(true, Discount(100, member: true) > 0));
Test("4. an honest test", () => Equal(95m, Discount(100, member: true)));

// Members should pay 5 percent LESS. Somebody has mixed this up.
static decimal Discount(decimal price, bool member) => member ? price * 1.05m : price;

static void Equal<T>(T expected, T actual)
{
    if (!Equals(expected, actual)) throw new Exception($"expected {expected}, but got {actual}");
}

static void Test(string name, Action test)
{
    try { test(); Console.WriteLine($"green  {name}"); }
    catch (Exception e) { Console.WriteLine($"RED    {name}: {e.Message}"); }
}
