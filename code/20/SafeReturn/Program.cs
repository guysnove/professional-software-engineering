static string SafeReturn(string? url) =>
    url is ['/', ..] && !url.StartsWith("//") && !url.StartsWith("/\\") ? url : "/";

Console.WriteLine(SafeReturn("/tasks/3"));
