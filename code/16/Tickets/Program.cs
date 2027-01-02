Console.WriteLine($"no protection: {await SellAsync(new Careless(), 100)} tickets left");
Console.WriteLine($"one at a time: {await SellAsync(new OneAtATime(), 100)} tickets left");
Console.WriteLine($"one step:      {await SellAsync(new OneStep(), 100)} tickets left");

static async Task<int> SellAsync(ITickets tickets, int buyers)           // all at the same moment
{
    await Task.WhenAll(Enumerable.Range(0, buyers).Select(_ => tickets.SellOneAsync()));
    return tickets.Left;
}

interface ITickets { int Left { get; } Task SellOneAsync(); }

class Careless : ITickets
{
    public int Left { get; private set; } = 100;
    public async Task SellOneAsync()
    {
        int seen = Left;                  // look
        await Task.Delay(100);            // ask the payment service
        Left = seen - 1;                  // write
    }
}

class OneAtATime : ITickets
{
    private readonly SemaphoreSlim _door = new(1);
    public int Left { get; private set; } = 100;
    public async Task SellOneAsync()
    {
        await _door.WaitAsync();          // one comes in, and the others wait
        try
        {
            int seen = Left;
            await Task.Delay(1);
            Left = seen - 1;
        }
        finally { _door.Release(); }      // also after an exception. Otherwise, the door stays closed
    }
}

class OneStep : ITickets
{
    private int _left = 100;
    public int Left => _left;
    public async Task SellOneAsync()
    {
        await Task.Delay(100);            // the waiting comes first
        Interlocked.Decrement(ref _left); // look and write in a single step
    }
}
