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

    public static async Task TrueAsync(Func<Task<bool>> ask, int seconds = 5)
    {
        var clock = Stopwatch.StartNew();
        while (!await ask())
        {
            if (clock.Elapsed > TimeSpan.FromSeconds(seconds)) throw new TimeoutException($"Not true within {seconds} seconds.");
            await Task.Delay(50);
        }
    }
}
