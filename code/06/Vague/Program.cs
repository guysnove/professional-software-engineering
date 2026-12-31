static List<string> Vague(string sentence)
{
    string[] vague = ["fast", "easy", "soon", "always", "instant"];
    var found = new List<string>();
    foreach (string word in sentence.ToLowerInvariant().Split(' ', '.', ',', '!', '?'))
    {
        if (vague.Contains(word)) found.Add(word);
    }
    return found;
}

Console.WriteLine(string.Join(" ", Vague("It must be fast, and easy to use.")));
