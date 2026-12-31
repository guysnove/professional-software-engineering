string[] titles = ["Buy milk", "  Buy   MILK! ", "Buy milk ?", "v1.0 release"];

foreach (string title in titles)
{
    Console.WriteLine($"[{title}]");
    Console.WriteLine($"   first version: [{FirstKey(title)}]");
    Console.WriteLine($"   better order:  [{Key(title)}]");
}

// The first version: spaces first, then the marks at the end.
static string FirstKey(string title)
{
    string[] words = title.ToLowerInvariant().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    return string.Join(' ', words).TrimEnd('.', '!', '?');
}

// The better order: the marks at the end first, then the spaces.
static string Key(string title)
{
    string text = title.ToLowerInvariant().Trim().TrimEnd('.', '!', '?');
    string[] words = text.Split(' ', StringSplitOptions.RemoveEmptyEntries);
    return string.Join(' ', words);
}
