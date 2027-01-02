static string? Combine(string before, string a, string b) =>
    a == b ? a : a == before ? b : b == before ? a : null;

Console.WriteLine(Combine("20 percent", "20 percent", "from the settings"));
