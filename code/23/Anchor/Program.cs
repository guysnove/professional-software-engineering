static string Anchor(string heading)
{
    var kept = heading.Trim().ToLower().Where(c => char.IsLetterOrDigit(c) || c is ' ' or '-');
    return string.Concat(kept).Replace(' ', '-');
}

Console.WriteLine(Anchor("4. Run the tests!"));
