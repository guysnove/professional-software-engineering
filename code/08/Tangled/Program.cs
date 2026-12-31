Console.WriteLine(OrderProcessor.Process("Ana", "gold", "MUG", 2, "4242"));
Console.WriteLine(OrderProcessor.Process("Ben", "regular", "CAP", 1, "4242"));

static class OrderProcessor
{
    static readonly Dictionary<string, int> stock = new() { ["MUG"] = 10, ["CAP"] = 0 };

    public static string Process(string customer, string level, string product, int count, string card)
    {
        // 1. check
        if (stock[product] < count) return $"{customer}: not enough {product}";

        // 2. price and discounts
        decimal total = count * 10m;
        if (level == "gold") total *= 0.90m;
        var today = DateOnly.FromDateTime(DateTime.Now);
        if (today.Month == 11 && today.DayOfWeek == DayOfWeek.Friday && today.Day is >= 23 and <= 29) total *= 0.80m;

        // 3. charge the card
        var gateway = new CardGateway();
        if (!gateway.Charge(card, total)) return $"{customer}: card declined";

        // 4. take the products, 5. tell the customer
        stock[product] -= count;
        new Mailer().Send(customer, "Thank you!");
        return $"{customer}: paid";
    }
}

class CardGateway { public bool Charge(string card, decimal amount) { Console.WriteLine("  (real money moves)"); return card != "0000"; } }
class Mailer { public void Send(string to, string text) => Console.WriteLine($"  (a real mail to {to})"); }
