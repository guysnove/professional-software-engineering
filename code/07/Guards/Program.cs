static string Message(string? title, bool done, int? daysLeft)
{
    if (string.IsNullOrWhiteSpace(title)) return "no task";
    if (done) return $"{title}: done";
    if (daysLeft is null) return $"{title}: no date";
    return daysLeft < 0 ? $"{title}: late" : $"{title}: {daysLeft} days left";
}

Console.WriteLine(Message("Report", false, 3));
