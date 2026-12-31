static string Label(string name, string? title, int stars)
{
    string text = title is null or "" ? name : $"{title} {name}";
    return stars > 0 ? $"{text} {new string('*', stars)}" : text;
}

Console.WriteLine(Label("Ana", "Dr.", 2));
