var db = new List<(string Owner, string Title)>();
Console.WriteLine($"{TestAdd(db)} {TestAdd(db)}");

static bool TestAdd(List<(string Owner, string Title)> db)
{
    string me = $"ana-{Guid.NewGuid():N}";
    db.Add((me, "Pay rent"));
    return db.Count(t => t.Owner == me) == 1;
}
