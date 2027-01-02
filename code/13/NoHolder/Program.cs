var pages = new Pages();
Console.WriteLine(string.Join(" ", await Task.WhenAll(pages.HelloAsync("Ana", 60), pages.HelloAsync("Ben", 10))));

class Pages
{
    public async Task<string> HelloAsync(string name, int workMs)
    {
        await Task.Delay(workMs);
        return $"Hello {name}!";
    }
}
