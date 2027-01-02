// A stub: gives the answer that we need.
var checkout = new Checkout(new StubCoupons(percent: 20), new SpyMail());
Console.WriteLine($"with a coupon: {checkout.Pay("ana@example.com", 50m, "SPRING")}");

// A spy: takes notes, and we look at them afterward.
var mail = new SpyMail();
new Checkout(new StubCoupons(percent: 0), mail).Pay("ana@example.com", 50m, null);
Console.WriteLine($"receipts: {string.Join(", ", mail.Sent)}");

// A dummy that raises the alarm: without a code, nobody may ask for a coupon.
Console.WriteLine($"without a code: {new Checkout(new NobodyAsks(), new SpyMail()).Pay("ana@example.com", 50m, null)}");

// A fake: it really works, only in memory.
var coupons = new FakeCoupons();
coupons.Add("spring", 20);
Console.WriteLine($"SPRING and spring are the same: {coupons.PercentFor("SPRING") == 20}");

class Checkout(ICoupons coupons, IMail mail)
{
    public decimal Pay(string customer, decimal price, string? code)
    {
        decimal total = code is null ? price : price * (100 - coupons.PercentFor(code)) / 100;
        mail.Send(customer, $"You have paid {total}");
        return total;
    }
}

interface ICoupons { int PercentFor(string code); }
interface IMail { void Send(string to, string text); }

class StubCoupons(int percent) : ICoupons { public int PercentFor(string code) => percent; }
class SpyMail : IMail { public List<string> Sent { get; } = []; public void Send(string to, string text) => Sent.Add($"{to}: {text}"); }
class NobodyAsks : ICoupons { public int PercentFor(string code) => throw new InvalidOperationException("Nobody should have asked."); }

class FakeCoupons : ICoupons
{
    private readonly Dictionary<string, int> _percents = new(StringComparer.OrdinalIgnoreCase);
    public void Add(string code, int percent) => _percents[code] = percent;
    public int PercentFor(string code) => _percents.GetValueOrDefault(code);
}
