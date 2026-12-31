static string Leave(string[] members, string lead, string who)
{
    if (!members.Contains(who)) return "not a member";
    if (members.Length == 1) return "the team is deleted";
    return who == lead ? "choose a new lead first" : "ok";
}

Console.WriteLine(Leave(["Maya", "Sam"], "Maya", "Maya"));
