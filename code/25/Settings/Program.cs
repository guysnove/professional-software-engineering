static Dictionary<string, string> Settings(Dictionary<string, string> inImage, string[] fromOutside)
{
    var result = new Dictionary<string, string>(inImage);
    foreach (string line in fromOutside)
    {
        int i = line.IndexOf('=');
        result[line[..i].Replace("__", ":")] = line[(i + 1)..];
    }
    return result;
}

Console.WriteLine(Settings(new() { ["Email:Port"] = "587" }, ["Email__Port=25"])["Email:Port"]);
