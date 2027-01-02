string[] lines = ["1001,Desk lamp,2", "1002,Chair,x", "1003,Notebook,5", "oops", "1004,Pen,10"];
var store = new ShakyStore();
int imported = 0;

foreach (string line in lines)
{
    if (!TryRead(line, out var order))                         // 1. bad input: expected, so no exception
    {
        Console.WriteLine($"skipped: “{line}”");
        continue;
    }
    await SaveAsync(order!);
    imported++;
}
Console.WriteLine($"{imported} of {lines.Length} lines imported");

async Task SaveAsync(Order order)
{
    for (int attempt = 1; ; attempt++)
    {
        try
        {
            store.Save(order);
            return;
        }
        catch (IOException e) when (attempt < 3)               // 2. it may pass: wait, and try again
        {
            Console.WriteLine($"order {order.Number}: {e.Message} Attempt {attempt} of 3.");
            await Task.Delay(50 * attempt);
        }
    }
}                                                              // 3. everything else is a bug: we do not catch it

static bool TryRead(string line, out Order? order)
{
    string[] parts = line.Split(',');
    order = parts.Length == 3 && int.TryParse(parts[0], out int number) && int.TryParse(parts[2], out int count) && count > 0
        ? new Order(number, parts[1], count) : null;
    return order is not null;
}

record Order(int Number, string Product, int Count);

class ShakyStore                                               // each third call fails, like a bad connection
{
    private int _calls;
    public void Save(Order order)
    {
        if (++_calls % 3 == 0) throw new IOException("The store did not answer.");
    }
}
