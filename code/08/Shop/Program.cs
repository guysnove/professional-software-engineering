// The parts for a test: a day of our choice, no money, no mail.
var blackFriday = new DateOnly(2026, 11, 27);
var gateway = new FakeGateway();
var messages = new FakeNotifier();
var stock = new Stock(new() { ["MUG"] = 10, ["CAP"] = 0 });
var shop = new OrderService(stock, new PriceCalculator([new GoldDiscount(), new BlackFridayDiscount()], blackFriday), gateway, messages);

Check("gold on Black Friday", 14.40m, shop.Place(new("Ana", true, "MUG", 2, "4242")).Total);
Check("mugs left", 8, stock.Count("MUG"));
Check("one message", 1, messages.Sent.Count);

Check("card declined", "the card was declined", shop.Place(new("Ben", false, "MUG", 1, "0000")).Problem!);
Check("no mug was taken", 8, stock.Count("MUG"));
Check("no message to Ben", 1, messages.Sent.Count);

Check("no caps", "not enough CAP", shop.Place(new("Ben", false, "CAP", 1, "4242")).Problem!);
Check("the card was not touched", 1, gateway.Charged.Count);

static void Check(string what, object expected, object actual) =>
    Console.WriteLine($"{(expected.Equals(actual) ? "ok   " : "WRONG")} {what}: expected {expected}, got {actual}");

record Order(string Customer, bool IsGold, string Product, int Count, string Card);
record Result(string? Problem, decimal Total);

// The order of the steps, and nothing else.
class OrderService(Stock stock, PriceCalculator prices, IPaymentGateway payments, INotifier notifier)
{
    public Result Place(Order order)
    {
        if (stock.Count(order.Product) < order.Count) return new($"not enough {order.Product}", 0);

        decimal total = prices.PriceOf(order);
        if (!payments.Charge(order.Card, total)) return new("the card was declined", 0);

        stock.Take(order.Product, order.Count);
        notifier.OrderPlaced(order.Customer, total);
        return new(null, total);
    }
}

class Stock(Dictionary<string, int> counts)
{
    public int Count(string product) => counts.GetValueOrDefault(product);
    public void Take(string product, int count) => counts[product] -= count;
}

// Prices. It knows that there are discounts, but not which ones.
class PriceCalculator(IReadOnlyList<IDiscount> discounts, DateOnly today)
{
    public decimal PriceOf(Order order)
    {
        decimal total = order.Count * 10m;
        foreach (IDiscount discount in discounts) total = discount.Apply(order, total, today);
        return Math.Round(total, 2);
    }
}

interface IDiscount { decimal Apply(Order order, decimal total, DateOnly today); }

class GoldDiscount : IDiscount
{
    public decimal Apply(Order order, decimal total, DateOnly today) => order.IsGold ? total * 0.90m : total;
}

class BlackFridayDiscount : IDiscount
{
    public decimal Apply(Order order, decimal total, DateOnly today) => IsBlackFriday(today) ? total * 0.80m : total;

    static bool IsBlackFriday(DateOnly d) => d.Month == 11 && d.DayOfWeek == DayOfWeek.Friday && d.Day is >= 23 and <= 29;
}

// What the shop needs from outside, in its own words.
interface IPaymentGateway { bool Charge(string card, decimal amount); }
interface INotifier { void OrderPlaced(string customer, decimal total); }

class FakeGateway : IPaymentGateway
{
    public List<decimal> Charged { get; } = new();
    public bool Charge(string card, decimal amount)
    {
        if (card == "0000") return false;
        Charged.Add(amount);
        return true;
    }
}

class FakeNotifier : INotifier
{
    public List<string> Sent { get; } = new();
    public void OrderPlaced(string customer, decimal total) => Sent.Add(customer);
}
