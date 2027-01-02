Console.WriteLine("A: stop waiting");
try
{
    await SlowAsync("A").WaitAsync(TimeSpan.FromMilliseconds(300));
}
catch (TimeoutException) { Console.WriteLine("A: we have gone."); }
await Task.Delay(1000);

Console.WriteLine("B: stop the work");
using var limit = new CancellationTokenSource(300);
try
{
    await SlowAsync("B", limit.Token);
}
catch (OperationCanceledException) { Console.WriteLine("B: we have gone."); }
await Task.Delay(1000);
Console.WriteLine("B: and nothing more came.");

static async Task SlowAsync(string name, CancellationToken cancel = default)
{
    await Task.Delay(900, cancel);
    Console.WriteLine($"{name}: The slow service has finished, and has sent the invoice.");
}
