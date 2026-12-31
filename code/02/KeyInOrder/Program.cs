static string Key(string title)
{
    string text = title.ToLowerInvariant().Trim().TrimEnd('.', '!', '?');
    string[] words = text.Split(' ', StringSplitOptions.RemoveEmptyEntries);
    return string.Join(' ', words);
}

Console.WriteLine($"[{Key("Buy milk !")}]");
