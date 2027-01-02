static int WhoMay(string? user, bool isAdmin, string action, string owner)
{
    if (user is null) return 401;
    if (action == "accounts") return isAdmin ? 200 : 403;
    if (user != owner) return 404;
    return 200;
}

Console.WriteLine(WhoMay("ana", false, "read", "ana"));
