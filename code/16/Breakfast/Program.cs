using System.Diagnostics;

var clock = Stopwatch.StartNew();
await MakeAsync("coffee");
await MakeAsync("eggs");
await MakeAsync("toast");
Console.WriteLine($"one after the other: {clock.Elapsed.TotalSeconds:0} seconds");

clock.Restart();
var coffee = MakeAsync("coffee");            // started, and not waited for yet
var eggs = MakeAsync("eggs");
var toast = MakeAsync("toast");
string[] table = await Task.WhenAll(coffee, eggs, toast);
Console.WriteLine($"all at once:         {clock.Elapsed.TotalSeconds:0} second");
Console.WriteLine(string.Join(", ", table));

static async Task<string> MakeAsync(string what)
{
    await Task.Delay(1000);                  // the machine works, and we do not
    return what;
}
