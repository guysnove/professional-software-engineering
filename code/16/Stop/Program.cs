using var source = new CancellationTokenSource();
source.CancelAfter(1100);                                     // the user closes the page

try
{
    await ExportAsync(10, source.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Canceled. This is no error: somebody wanted it.");
}

static async Task ExportAsync(int pages, CancellationToken cancel)
{
    int done = 0;
    try
    {
        for (int page = 1; page <= pages; page++)
        {
            await Task.Delay(400, cancel);                    // the work, which can be stopped too
            done = page;
            Console.WriteLine($"page {page} written");
        }
    }
    finally
    {
        Console.WriteLine($"cleaning up: {done} of {pages} pages were written");       // this runs in any case
    }
}
