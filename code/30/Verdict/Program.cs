static string Verdict((string Claim, bool Right, bool Accepted)[] results)
{
    if (results.Length == 0) return "nobody has looked";
    int open = results.Count(r => !r.Right && !r.Accepted);
    if (open > 0) return $"no: {open} open";
    int limits = results.Count(r => !r.Right);
    return limits == 0 ? "yes" : $"yes, with {limits} known";
}

Console.WriteLine(Verdict([("builds", true, false), ("only one copy", false, true)]));
