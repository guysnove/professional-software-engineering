// 1. await: the exception arrives as if the code were not asynchronous at all.
try { await FailAsync("The disk is full.", 10); }
catch (IOException e) { Console.WriteLine($"await:    {e.Message}"); }

// 2. Two at once: await shows one of them. The task knows both.
var both = Task.WhenAll(FailAsync("first", 50), FailAsync("second", 10));
try { await both; }
catch (IOException) { Console.WriteLine($"WhenAll:  {both.Exception!.InnerExceptions.Count} went wrong"); }

// 3. Nobody waits for it.
_ = FailAsync("Nobody will ever read this.", 10);
await Task.Delay(200);
Console.WriteLine("no await: everything is fine, or so it seems");

static async Task FailAsync(string message, int ms)
{
    await Task.Delay(ms);
    throw new IOException(message);
}
