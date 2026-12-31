static Dictionary<string, int> CountWords(string text)
{
    var counts = new Dictionary<string, int>();
    foreach (string word in text.ToLowerInvariant().Split(' ', StringSplitOptions.RemoveEmptyEntries))
    {
        counts.TryGetValue(word, out int n);
        counts[word] = n + 1;
    }
    return counts;
}

Console.WriteLine(CountWords("fix login Fix page")["fix"]);
