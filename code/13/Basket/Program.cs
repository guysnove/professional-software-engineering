// The checkout was registered as a singleton: it is created once and kept for all requests.
Checkout? kept = null;
Checkout GetCheckout(Basket basketOfThisRequest) => kept ??= new Checkout(basketOfThisRequest);

Request("Ana", "Book");
Request("Ben", "Lamp");

void Request(string name, string item)
{
    var basket = new Basket();                           // scoped: a new one for each request
    var checkout = GetCheckout(basket);                  // singleton: which basket does it hold?
    checkout.Add(item);
    Console.WriteLine($"{name} sees: {string.Join(", ", checkout.Items)}");
}

class Basket { public List<string> Items { get; } = []; }

class Checkout(Basket basket)
{
    public void Add(string item) => basket.Items.Add(item);
    public IReadOnlyList<string> Items => basket.Items;
}
