string[] countries = ["US", "CA", "UK", "DE", "FR", "JP", "BR", ""];
double[] weights = [-1, 0, 0.1, 0.5, 1, 2.675, 7.3, 12.5, 19.99, 20, 20.01, 35];
string?[] coupons = [null, "", "FREESHIP", "HALF", "half", "SAVE10"];
int[] itemCounts = [0, 1, 10, 11, 40];

Compare("cleaned up", (c, w, e, m, k, n) => NewQuote(c, w, e, m, k, n));
Compare("coupons ignore capitals", (c, w, e, m, k, n) => NewQuote(c, w, e, m, k?.ToUpperInvariant(), n));
Compare("decimal in place of double", DecimalQuote);

void Compare(string name, Func<string, double, bool, bool, string?, int, string> quote)
{
    int same = 0, different = 0;
    string first = "";
    foreach (string c in countries)
    foreach (double w in weights)
    foreach (bool e in new[] { false, true })
    foreach (bool m in new[] { false, true })
    foreach (string? k in coupons)
    foreach (int n in itemCounts)
    {
        string before = OldQuote(c, w, e, m, k, n), now = quote(c, w, e, m, k, n);
        if (before == now) same++;
        else if (different++ == 0) first = $"    first: {c} {w} kg, coupon {k ?? "none"}, {n} items: {before} -> {now}\n";
    }
    Console.Write($"{name}: {same:N0} the same, {different:N0} different\n{first}");
}

// ---------- the cleaned-up version ----------
static string NewQuote(string country, double weight, bool express, bool member, string? coupon, int items)
{
    var (start, perKg, days) = (country, express) switch
    {
        ("US" or "CA", true) => (15, 2.5, "1-2 days"),
        ("US" or "CA", false) => (5, 1.2, "3-5 days"),
        ("UK" or "DE" or "FR", true) => (25, 4.0, "2-3 days"),
        ("UK" or "DE" or "FR", false) => (9, 2.0, "5-8 days"),
        (_, false) => (20, 3.5, "10-15 days"),
        _ => (0, 0.0, ""),
    };
    if (days == "") return "Express is not available for " + country;

    double total = start + weight * perKg;
    if (weight > 20) total += 10;
    if (member) total *= total > 50 ? 0.85 : 0.9;
    total = coupon switch
    {
        "FREESHIP" when !express && total < 30 => 0,
        "HALF" => total / 2,
        _ => total,
    };
    if (items > 10) total += items * 0.25;
    total = Math.Round(total, 2);
    return total == 0 ? $"Free shipping ({days})" : FormattableString.Invariant($"Total: {total:0.00} ({days})");
}

// ---------- the same with decimal ----------
static string DecimalQuote(string country, double weight, bool express, bool member, string? coupon, int items)
{
    var (start, perKg, days) = (country, express) switch
    {
        ("US" or "CA", true) => (15m, 2.5m, "1-2 days"),
        ("US" or "CA", false) => (5m, 1.2m, "3-5 days"),
        ("UK" or "DE" or "FR", true) => (25m, 4.0m, "2-3 days"),
        ("UK" or "DE" or "FR", false) => (9m, 2.0m, "5-8 days"),
        (_, false) => (20m, 3.5m, "10-15 days"),
        _ => (0m, 0m, ""),
    };
    if (days == "") return "Express is not available for " + country;

    decimal total = start + (decimal)weight * perKg;
    if (weight > 20) total += 10;
    if (member) total *= total > 50 ? 0.85m : 0.9m;
    total = coupon switch
    {
        "FREESHIP" when !express && total < 30 => 0,
        "HALF" => total / 2,
        _ => total,
    };
    if (items > 10) total += items * 0.25m;
    total = Math.Round(total, 2);
    return total == 0 ? $"Free shipping ({days})" : FormattableString.Invariant($"Total: {total:0.00} ({days})");
}

// ---------- the old version, unchanged ----------
static string OldQuote(string country, double weight, bool express, bool member, string? coupon, int items)
{
    double total = 0;
    string days = "";
    if (country == "US" || country == "CA")
    {
        if (express)
        {
            total = 15 + weight * 2.5;
            days = "1-2 days";
        }
        else
        {
            total = 5 + weight * 1.2;
            days = "3-5 days";
        }
    }
    else if (country == "UK" || country == "DE" || country == "FR")
    {
        if (express)
        {
            total = 25 + weight * 4.0;
            days = "2-3 days";
        }
        else
        {
            total = 9 + weight * 2.0;
            days = "5-8 days";
        }
    }
    else
    {
        if (express)
        {
            return "Express is not available for " + country;
        }
        else
        {
            total = 20 + weight * 3.5;
            days = "10-15 days";
        }
    }
    if (weight > 20)
    {
        total = total + 10;
    }
    if (member == true)
    {
        if (total > 50)
        {
            total = total * 0.85;
        }
        else
        {
            total = total * 0.9;
        }
    }
    if (coupon != null && coupon != "")
    {
        if (coupon == "FREESHIP" && express == false && total < 30)
        {
            total = 0;
        }
        if (coupon == "HALF")
        {
            total = total / 2;
        }
    }
    if (items > 10)
    {
        total = total + items * 0.25;
    }
    total = Math.Round(total, 2);
    if (total == 0)
    {
        return "Free shipping (" + days + ")";
    }
    return "Total: " + total.ToString("0.00", System.Globalization.CultureInfo.InvariantCulture) + " (" + days + ")";
}
