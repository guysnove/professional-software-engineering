Console.WriteLine($"old rocket, speed value 20,000: {ToShort(20_000.0)}");
Console.WriteLine($"new rocket, speed value 50,000: {ToShort(50_000.0)}");

// The number has to fit into 16 bits: from -32,768 to 32,767.
static string ToShort(double value)
{
    try { return checked((short)value).ToString(); }
    catch (OverflowException) { return "does not fit. The computer stops."; }
}
