using System.Globalization;

static decimal ReadPrice(string text)
{
    // The point is always the decimal sign, and separators for thousands are refused.
    return decimal.Parse(text, NumberStyles.AllowDecimalPoint, CultureInfo.InvariantCulture);
}

Console.WriteLine(ReadPrice("12.99"));
