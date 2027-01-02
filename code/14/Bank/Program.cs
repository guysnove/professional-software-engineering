foreach (bool safe in new[] { false, true })
{
    var bank = new Bank();
    try { bank.Transfer("Ana", "Ben", 30, safe, powerFails: true); }
    catch (Exception e) { Console.Write($"{e.Message} "); }
    Console.WriteLine($"{(safe ? "With" : "Without")} a transaction: Ana {bank.Money["Ana"]}, Ben {bank.Money["Ben"]}, together {bank.Money.Values.Sum()}");
}

class Bank
{
    public Dictionary<string, int> Money { get; private set; } = new() { ["Ana"] = 100, ["Ben"] = 0 };

    public void Transfer(string from, string to, int amount, bool safe, bool powerFails)
    {
        var work = safe ? new Dictionary<string, int>(Money) : Money;       // safe: write on a copy first
        work[from] -= amount;
        if (powerFails) throw new Exception("The power fails.");
        work[to] += amount;
        Money = work;                                                       // one step: now it counts
    }
}
