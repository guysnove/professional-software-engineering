static string PageAfter(string[] steps)
{
    var before = new Stack<string>();
    string current = "home";
    foreach (string step in steps)
    {
        if (step != "back")
        {
            before.Push(current);
            current = step;
        }
        else if (before.Count > 0)
        {
            current = before.Pop();
        }
    }
    return current;
}

Console.WriteLine(PageAfter(["news", "sport", "back"]));
