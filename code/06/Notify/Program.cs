static string? WhoIsNotified(string assignedBy, string? before, string? after)
{
    if (after is null || after == before) return null;
    return after == assignedBy ? null : after;
}

Console.WriteLine(WhoIsNotified("Maya", "Sam", "Lena"));
