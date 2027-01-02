var wallet = new Wallet();
wallet.Add(20);
Console.WriteLine($"{wallet.TrySpend(15)} {wallet.TrySpend(15)} {wallet.Balance}");

class Wallet
{
    public decimal Balance { get; private set; }

    public void Add(decimal amount)
    {
        if (amount <= 0) throw new ArgumentException("The amount must be positive.");
        Balance += amount;
    }

    public bool TrySpend(decimal amount)
    {
        if (amount <= 0) throw new ArgumentException("The amount must be positive.");
        if (amount > Balance) return false;
        Balance -= amount;
        return true;
    }
}
