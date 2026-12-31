decimal Total(int count, decimal price, List<IDiscount> discounts)
{
    decimal total = count * price;
    foreach (IDiscount d in discounts) total = d.Apply(count, total);
    return total;
}

Console.WriteLine(Total(10, 2m, [new BulkDiscount()]));

interface IDiscount { decimal Apply(int count, decimal total); }

class BulkDiscount : IDiscount
{
    public decimal Apply(int count, decimal total) => count >= 10 ? total * 0.95m : total;
}
