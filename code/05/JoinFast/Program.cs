static string Join(string[] words)
{
    var text = new System.Text.StringBuilder();
    foreach (string word in words)
    {
        if (text.Length > 0) text.Append(", ");
        text.Append(word);
    }
    return text.ToString();
}

Console.WriteLine(Join(["bread", "milk", "tea"]));
