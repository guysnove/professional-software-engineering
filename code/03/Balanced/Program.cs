static bool IsBalanced(string text)
{
    var open = new Stack<char>();
    foreach (char c in text)
    {
        if (c is '(' or '[')
        {
            open.Push(c);
        }
        else if (c is ')' or ']')
        {
            if (open.Count == 0) return false;
            char partner = c == ')' ? '(' : '[';
            if (open.Pop() != partner) return false;
        }
    }
    return open.Count == 0;
}

Console.WriteLine(IsBalanced("(a[b])"));
