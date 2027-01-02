var bank = new Bank();
Console.WriteLine($"{bank.Pay(10, "a")} {bank.Pay(10, "a")} {bank.Pay(5, "b")} {bank.Paid}");

class Bank
{
    private readonly Dictionary<string, (decimal Amount, int Receipt)> _done = [];
    public decimal Paid { get; private set; }

    public int Pay(decimal amount, string key)
    {
        if (_done.TryGetValue(key, out var old))
            return old.Amount == amount ? old.Receipt : throw new InvalidOperationException("This key belongs to another payment.");
        Paid += amount;
        int receipt = _done.Count + 1;
        _done[key] = (amount, receipt);
        return receipt;
    }
}
