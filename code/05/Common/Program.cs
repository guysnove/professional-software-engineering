static int Common(string[] a, string[] b)
{
    var inB = new HashSet<string>(b);
    var both = new HashSet<string>();
    foreach (string name in a)
    {
        if (inB.Contains(name)) both.Add(name);
    }
    return both.Count;
}

Console.WriteLine(Common(["Ana", "Ben", "Cleo"], ["Ben", "Dan", "Cleo"]));
