Check("(a[b]{c})", true, IsBalanced("(a[b]{c})"));
Check("(a[b)]", false, IsBalanced("(a[b)]"));
Check("((", false, IsBalanced("(("));
Check(")(", false, IsBalanced(")("));
Check("empty text", true, IsBalanced(""));

static bool IsBalanced(string text)
{
    var open = new Stack<char>();
    foreach (char c in text)
    {
        if (c is '(' or '[' or '{')
        {
            open.Push(c);
        }
        else if (c is ')' or ']' or '}')
        {
            if (open.Count == 0) return false;             // nothing is open
            char partner = c switch { ')' => '(', ']' => '[', _ => '{' };
            if (open.Pop() != partner) return false;       // the wrong kind
        }
    }
    return open.Count == 0;                                // is something still open?
}

static void Check(string what, object expected, object actual) =>
    Console.WriteLine($"{(expected.Equals(actual) ? "ok   " : "WRONG")} {what}: expected {expected}, got {actual}");
