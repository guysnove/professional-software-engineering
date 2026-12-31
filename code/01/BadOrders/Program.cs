static string Check(string id, string quantity)
{
    if (!int.TryParse(quantity, out int number))
    {
        return $"Order {id}: the quantity '{quantity}' is not a whole number.";
    }
    if (number < 1)
    {
        return $"Order {id}: the quantity {number} is too small.";
    }
    return "ok";
}

Console.WriteLine(Check("1001", "2"));
Console.WriteLine(Check("1005", "one"));
