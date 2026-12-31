foreach (int n in new[] { 1_000, 2_000, 4_000 })
{
    string[] emails = [.. Enumerable.Range(0, n).Select(i => $"user{i}@example.com")];
    long looks = 0;
    bool same = WithList(emails, ref looks).SequenceEqual(WithSet(emails));
    Console.WriteLine($"{n:N0} addresses: the list was read {looks,9:N0} times, the set was asked {n:N0} times (same: {same})");
}

static List<string> WithList(string[] emails, ref long looks)
{
    var unique = new List<string>();
    foreach (string email in emails)
    {
        looks += unique.Count;                      // Contains reads all of them if the address is new
        if (!unique.Contains(email)) unique.Add(email);
    }
    return unique;
}

static List<string> WithSet(string[] emails)
{
    var seen = new HashSet<string>();
    var unique = new List<string>();
    foreach (string email in emails)
    {
        if (seen.Add(email)) unique.Add(email);     // Add says whether it is new
    }
    return unique;
}
