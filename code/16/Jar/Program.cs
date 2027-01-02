var jar = new Jar();
await Task.WhenAll(Enumerable.Range(0, 20).Select(_ => jar.AddAsync(5)));
Console.WriteLine(jar.Euros);

class Jar
{
    private readonly SemaphoreSlim _door = new(1);
    public int Euros { get; private set; }

    public async Task AddAsync(int amount)
    {
        await _door.WaitAsync();
        try
        {
            if (amount <= 0) throw new ArgumentException("Nothing was added.");
            int seen = Euros;
            await Task.Delay(1);
            Euros = seen + amount;
        }
        finally { _door.Release(); }
    }
}
