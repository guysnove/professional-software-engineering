static List<string> Missing(HashSet<string> done)
{
    string[] agreed = ["criteria", "tests", "review", "docs"];
    return agreed.Where(a => !done.Contains(a)).ToList();
}

Console.WriteLine(string.Join(", ", Missing(["criteria", "review"])));
