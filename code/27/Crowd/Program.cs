int questions = 0;

// The note has just run out, and 100 visitors come at the same moment.
Dictionary<string, Task<string>> running = [];
await Task.WhenAll(Enumerable.Range(1, 100).Select(_ => AskDatabaseAsync()));
Console.WriteLine($"Each one asks:          {questions} questions");

questions = 0;
await Task.WhenAll(Enumerable.Range(1, 100).Select(_ => OnlyOneAsksAsync("menu")));
Console.WriteLine($"One asks, others wait:  {questions} question");

async Task<string> AskDatabaseAsync()
{
    questions++;
    await Task.Delay(50);
    return "the answer";
}

// Whoever comes while somebody is already asking waits for the same answer.
Task<string> OnlyOneAsksAsync(string key)
{
    if (!running.TryGetValue(key, out var task)) running[key] = task = AskDatabaseAsync();
    return task;
}
