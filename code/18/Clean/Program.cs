static (string Title, string? Notes) Clean(string? title, string? notes) =>
    ((title ?? "").Trim(), string.IsNullOrWhiteSpace(notes) ? null : notes);

Console.WriteLine(Clean("  Pay rent ", " "));
