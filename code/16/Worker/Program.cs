using System.Threading.Channels;

var queue = Channel.CreateBounded<string>(100);                        // at most 100 may wait
foreach (string photo in new[] { "beach", "cat", "broken", "party", "garden", "dog" }) queue.Writer.TryWrite(photo);
Console.WriteLine("The requests have answered. 6 photos are waiting.");

using var stopping = new CancellationTokenSource();
var worker = WorkAsync(stopping.Token);
await Task.Delay(1400);
Console.WriteLine("The app stops.");
stopping.Cancel();
await worker;

async Task WorkAsync(CancellationToken cancel)
{
    try
    {
        await foreach (string photo in queue.Reader.ReadAllAsync(cancel))
        {
            try
            {
                if (photo == "broken") throw new InvalidDataException("This is no picture.");
                await Task.Delay(400, cancel);
                Console.WriteLine($"{photo}: smaller now");
            }
            catch (Exception e) when (e is not OperationCanceledException)
            {
                Console.WriteLine($"{photo}: {e.Message} The next one, please.");
            }
        }
    }
    catch (OperationCanceledException)
    {
        Console.WriteLine($"Not finished: the current one, and {queue.Reader.Count} that were still waiting.");
    }
}
