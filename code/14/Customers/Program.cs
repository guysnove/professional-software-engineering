var table = new Customers();
Console.WriteLine($"{table.TryAdd("Ana", "ana@example.com")} {table.TryAdd("", "x@example.com")} {table.TryAdd("Anna", "ANA@example.com")} {table.Count}");

class Customers
{
    private readonly Dictionary<string, string> _byEmail = new(StringComparer.OrdinalIgnoreCase);
    public int Count => _byEmail.Count;
    public bool TryAdd(string? name, string? email) =>
        !string.IsNullOrWhiteSpace(name) && !string.IsNullOrWhiteSpace(email) && _byEmail.TryAdd(email, name);
}
