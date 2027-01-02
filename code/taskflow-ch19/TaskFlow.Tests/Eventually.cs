using System.Diagnostics;

namespace TaskFlow.Tests;

// Book 2, chapter 16: for things that happen “a moment later”. It asks again and again until there is an answer.
public static class Eventually
{
    public static async Task<T> GetAsync<T>(Func<T?> ask, int seconds = 5) where T : class
    {
        var clock = Stopwatch.StartNew();
        while (clock.Elapsed < TimeSpan.FromSeconds(seconds))
        {
            if (ask() is { } answer) return answer;
            await Task.Delay(50);
        }
        throw new TimeoutException($"Nothing came within {seconds} seconds.");
    }
}
