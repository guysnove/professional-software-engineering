string[] emails = MakeEmails(1000);

Console.WriteLine($"Every pair:   {CountPairs(emails, out long comparisons)} duplicates, {comparisons:N0} comparisons");
Console.WriteLine($"Pigeonholes:  {CountWithGroups(emails, out long steps)} duplicates, {steps:N0} steps");

static string Key(string? email) => (email ?? "").Trim().ToLowerInvariant();

// Pattern 1: compare every address with every later one.
static int CountPairs(string[] emails, out long comparisons)
{
    int found = 0;
    comparisons = 0;
    for (int i = 0; i < emails.Length; i++)
    {
        for (int j = i + 1; j < emails.Length; j++)
        {
            comparisons++;
            if (Key(emails[i]) != "" && Key(emails[i]) == Key(emails[j])) found++;
        }
    }
    return found;
}

// Pattern 2: put every address into the pigeonhole with its key.
static int CountWithGroups(string[] emails, out long steps)
{
    var groups = new Dictionary<string, List<string>>();
    steps = 0;
    foreach (string email in emails)
    {
        steps++;
        string key = Key(email);
        if (key == "") continue;                    // no address: nothing to compare
        if (!groups.TryGetValue(key, out var group))
        {
            group = new List<string>();
            groups[key] = group;
        }
        group.Add(email);
    }
    return groups.Values.Count(g => g.Count > 1);
}

// Every 100th address repeats an earlier one, typed in another way.
static string[] MakeEmails(int n) =>
    Enumerable.Range(0, n)
              .Select(i => i % 100 == 99 ? $" Customer{i - 50}@Example.com" : $"customer{i}@example.com")
              .ToArray();
