// BrightCart's discount rules, as the owner of the shop explained them:
//   VIP customers: 10%.  Orders of 100.00 or more: 5%.  Coupon WELCOME10: 10%.
//   Discounts are not added. The customer gets the largest one.
//   Round to cents. Half a cent goes up.
static decimal Rate(decimal subtotal, bool isVip, string? coupon)
{
    decimal best = 0m;
    if (isVip) best = Math.Max(best, 0.10m);
    if (subtotal >= 100m) best = Math.Max(best, 0.05m);
    if (string.Equals(coupon?.Trim(), "WELCOME10", StringComparison.OrdinalIgnoreCase))
        best = Math.Max(best, 0.10m);
    return best;
}

static decimal Discount(decimal subtotal, bool isVip, string? coupon)
{
    if (subtotal < 0) throw new ArgumentOutOfRangeException(nameof(subtotal));
    decimal raw = subtotal * Rate(subtotal, isVip, coupon);
    return Math.Round(raw, 2, MidpointRounding.AwayFromZero);
}

Check("just below the limit", 0.00m, Discount(99.99m, false, null));
Check("exactly on the limit", 5.00m, Discount(100m, false, null));
Check("VIP on the limit", 10.00m, Discount(100m, true, null));
Check("half a cent", 0.01m, Discount(0.05m, false, "WELCOME10"));
Check("coupon with spaces", 8.00m, Discount(80m, false, " welcome10 "));
Check("unknown coupon", 0.00m, Discount(80m, false, "WELCOME20"));
Check("empty basket", 0.00m, Discount(0m, true, null));

// A tiny test: compare what we expect with what we get.
static void Check(string what, object expected, object actual)
{
    bool same = expected.Equals(actual);
    Console.WriteLine($"{(same ? "ok   " : "WRONG")} {what}: expected {expected}, got {actual}");
}
