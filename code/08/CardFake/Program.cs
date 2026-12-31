var gateway = new FakeGateway();
Console.WriteLine(Checkout(gateway, "4242", 25m));

static string Checkout(IPaymentGateway gateway, string card, decimal total) =>
    total <= 0 ? "nothing to pay" : gateway.Charge(card, total) ? "paid" : "declined";

interface IPaymentGateway { bool Charge(string card, decimal amount); }

class FakeGateway : IPaymentGateway
{
    public bool Decline { get; set; }
    public List<decimal> Charged { get; } = new();

    public bool Charge(string card, decimal amount)
    {
        if (Decline) return false;
        Charged.Add(amount);
        return true;
    }
}
