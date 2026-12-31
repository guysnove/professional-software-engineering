static decimal Total(decimal price, int count, bool isMember)
{
    const int BulkCount = 10;
    const decimal BulkDiscount = 0.10m, MemberDiscount = 0.05m;

    decimal discount = 0;
    if (count >= BulkCount) discount += BulkDiscount;
    if (isMember) discount += MemberDiscount;
    return price * count * (1 - discount);
}

Console.WriteLine(Total(2.00m, 10, true));
