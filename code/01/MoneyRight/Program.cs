static decimal Total(decimal price, int quantity, decimal discountPercent)
{
    decimal subtotal = price * quantity;
    decimal discount = subtotal * discountPercent / 100m;
    return Math.Round(subtotal - discount, 2, MidpointRounding.AwayFromZero);
}

Console.WriteLine(Total(12.99m, 2, 10m));
