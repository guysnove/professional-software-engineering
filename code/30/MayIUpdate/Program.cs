static string MayIUpdate(string mine, string theirs)
{
    var a = Version.Parse(mine);
    var b = Version.Parse(theirs);
    if (b <= a) return "nothing new";
    if (b.Major > a.Major) return "read first";
    return b.Minor > a.Minor ? "there is something new" : "just do it";
}

Console.WriteLine(MayIUpdate("1.4.2", "1.4.3"));
