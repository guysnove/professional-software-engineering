static List<string> Undocumented(string[] settings, string page)
{
    return settings.Where(s => !page.Contains($"`{s}`")).ToList();
}

Console.WriteLine(string.Join(", ", Undocumented(["Port", "Server"], "`Port` is the door.")));
