using System.Diagnostics;

// 100 requests, and each one waits for the database for 0.2 seconds.
var clock = Stopwatch.StartNew();
await Task.WhenAll(Enumerable.Range(0, 100).Select(_ => Task.Run(() => Thread.Sleep(200))));       // keeps its thread
var standing = clock.Elapsed;

clock.Restart();
await Task.WhenAll(Enumerable.Range(0, 100).Select(_ => Task.Run(() => Task.Delay(200))));         // gives it back
var free = clock.Elapsed;

Console.WriteLine($"Waiting with a thread took more than 1 second: {standing.TotalSeconds > 1}");
Console.WriteLine($"Waiting without one took less than 1 second:   {free.TotalSeconds < 1}");
if (args.Length > 0) Console.WriteLine($"{standing.TotalSeconds:0.0} and {free.TotalSeconds:0.0} on {Environment.ProcessorCount} cores");
