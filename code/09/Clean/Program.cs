var quoter = new ShippingQuoter();
Console.WriteLine(quoter.Quote(new("UK", 2.5, Speed.Express)));
Console.WriteLine(quoter.Quote(new("BR", 1, Speed.Express)));
Console.WriteLine(quoter.Quote("UK", 2.5, true, false, "", 1));          // the old way still works

// The question and the answer, as data with names.
enum Speed { Standard, Express }
record Request(string Country, double WeightKg, Speed Speed = Speed.Standard, bool IsMember = false, string? Coupon = null, int Items = 1);
record Answer(double Total, string Days, string? Problem = null);

// The price list of the carrier: one row for each zone.
record Rate(double Base, double PerKg, string Days) { public double For(double weightKg) => Base + weightKg * PerKg; }
record Zone(string[] Countries, Rate Standard, Rate? Express);

static class PriceList
{
    static readonly Zone[] zones =
    [
        new(["US", "CA"],       new(5, 1.2, "3-5 days"), new(15, 2.5, "1-2 days")),
        new(["UK", "DE", "FR"], new(9, 2.0, "5-8 days"), new(25, 4.0, "2-3 days")),
    ];
    static readonly Zone restOfWorld = new([], new(20, 3.5, "10-15 days"), Express: null);

    public static Rate? RateFor(string country, Speed speed)
    {
        Zone zone = zones.FirstOrDefault(z => z.Countries.Contains(country)) ?? restOfWorld;
        return speed == Speed.Express ? zone.Express : zone.Standard;
    }
}

// The rules of the shop.
static class Charges
{
    const double HeavyParcelKg = 20, HeavySurcharge = 10, BigOrder = 50, FreeShippingLimit = 30, HandlingPerItem = 0.25;
    const int ManyItems = 10;

    public static double Heavy(double total, double weightKg) => weightKg > HeavyParcelKg ? total + HeavySurcharge : total;

    public static double Member(double total, bool isMember) => !isMember ? total : total * (total > BigOrder ? 0.85 : 0.9);

    public static double Coupon(double total, string? coupon, Speed speed) => coupon switch
    {
        "FREESHIP" when speed == Speed.Standard && total < FreeShippingLimit => 0,
        "HALF" => total / 2,
        _ => total,
    };

    public static double Handling(double total, int items) => items > ManyItems ? total + items * HandlingPerItem : total;
}

class ShippingQuoter
{
    public Answer Quote(Request r)
    {
        Rate? rate = PriceList.RateFor(r.Country, r.Speed);
        if (rate is null) return new(0, "", "Express is not available for " + r.Country);

        double total = Charges.Heavy(rate.For(r.WeightKg), r.WeightKg);
        total = Charges.Member(total, r.IsMember);
        total = Charges.Coupon(total, r.Coupon, r.Speed);
        total = Charges.Handling(total, r.Items);
        return new(Math.Round(total, 2), rate.Days);
    }

    // The old method, for callers that have not moved yet. It asks the new one.
    public string Quote(string country, double weight, bool express, bool member, string? coupon, int items)
    {
        Answer a = Quote(new Request(country, weight, express ? Speed.Express : Speed.Standard, member, coupon, items));
        return a.Problem ?? (a.Total == 0 ? $"Free shipping ({a.Days})" : FormattableString.Invariant($"Total: {a.Total:0.00} ({a.Days})"));
    }
}
