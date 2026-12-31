// The rule is written once. Everything else asks this method.
static decimal Shipping(decimal subtotal)
{
    return subtotal > 60m ? 0m : 4.99m;
}

static string ShippingText(decimal subtotal)
{
    decimal cost = Shipping(subtotal);
    return cost == 0m ? "FREE" : cost.ToString();
}

Console.WriteLine($"Order of 55: pays {Shipping(55m)}, invoice says {ShippingText(55m)}");
Console.WriteLine($"Order of 75: pays {Shipping(75m)}, invoice says {ShippingText(75m)}");
