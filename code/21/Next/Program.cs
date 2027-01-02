static string Next(string version, params string[] changes)
{
    int[] v = version.Split('.').Select(int.Parse).ToArray();
    if (changes.Contains("breaking")) return $"{v[0] + 1}.0.0";
    if (changes.Contains("feature")) return $"{v[0]}.{v[1] + 1}.0";
    if (changes.Contains("repair")) return $"{v[0]}.{v[1]}.{v[2] + 1}";
    return version;
}

Console.WriteLine(Next("1.4.2", "repair"));
