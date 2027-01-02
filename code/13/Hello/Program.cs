var shared = new Holder();                               // one for all requests
var pages = await Task.WhenAll(Page("Ana", 200), Page("Ben", 50));
Console.WriteLine(string.Join("\n", pages));

async Task<string> Page(string signedIn, int workMs)
{
    shared.Name = signedIn;                              // remember who is asking
    await Task.Delay(workMs);                            // ask the database
    return $"The page for {signedIn} says: Hello, {shared.Name}!";
}

class Holder { public string Name { get; set; } = ""; }
