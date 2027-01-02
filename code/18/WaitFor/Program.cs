static async Task<bool> WaitFor(Func<bool> done, int maxTries)
{
    for (int i = 0; i < maxTries; i++)
    {
        if (done()) return true;
        await Task.Delay(1);
    }
    return false;
}

int asked = 0;
Console.WriteLine(await WaitFor(() => ++asked == 3, 10));
