Console.WriteLine(Quote("US", 25, false, true, "HALF", 12));

static string Quote(string country, double weight, bool express, bool member, string? coupon, int items)
{
    var (total, days) = BasePrice(country, weight, express);
    if (days == "") return "Express is not available for " + country;

    total = AddHeavySurcharge(total, weight);
    total = ApplyMemberDiscount(total, member);
    total = ApplyCoupon(total, coupon, express);
    total = AddHandling(total, items);
    return Format(total, days);
}

static double AddHeavySurcharge(double total, double weight)
{
    if (weight > 20)
    {
        total = total + 10;
    }
    return total;
}

static double ApplyMemberDiscount(double total, bool member)
{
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
    return total;
}

static double ApplyCoupon(double total, string? coupon, bool express)
{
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
    return total;
}

static double AddHandling(double total, int items)
{
    if (items > 10)
    {
        total = total + items * 0.25;
    }
    return total;
}

static (double Total, string Days) BasePrice(string country, double weight, bool express)
{
    if (country == "US" || country == "CA")
    {
        return express ? (15 + weight * 2.5, "1-2 days") : (5 + weight * 1.2, "3-5 days");
    }
    if (country == "UK" || country == "DE" || country == "FR")
    {
        return express ? (25 + weight * 4.0, "2-3 days") : (9 + weight * 2.0, "5-8 days");
    }
    return express ? (0, "") : (20 + weight * 3.5, "10-15 days");
}

static string Format(double total, string days)
{
    total = Math.Round(total, 2);
    if (total == 0)
    {
        return "Free shipping (" + days + ")";
    }
    return "Total: " + total.ToString("0.00", System.Globalization.CultureInfo.InvariantCulture) + " (" + days + ")";
}
