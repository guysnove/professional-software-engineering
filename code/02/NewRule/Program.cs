static decimal Rate(decimal subtotal, bool isVip)
{
    decimal best = 0m;
    if (isVip) best = Math.Max(best, 0.10m);
    if (subtotal >= 100m) best = Math.Max(best, 0.05m);
    if (subtotal >= 250m) best = Math.Max(best, 0.12m);
    return best;
}

Console.WriteLine(Rate(300m, true));
