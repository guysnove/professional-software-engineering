foreach (IAccounts store in new IAccounts[] { new QuickList(), new LikeADatabase() })
{
    store.Add("ana@example.com");
    string second;
    try { store.Add("ana@example.com"); second = "accepted"; }
    catch (InvalidOperationException e) { second = $"refused ({e.Message})"; }
    Console.WriteLine($"{store.GetType().Name,-14} the same address again: {second}");
}

interface IAccounts { void Add(string email); }

class QuickList : IAccounts                              // a list, quickly written
{
    private readonly List<string> _emails = [];
    public void Add(string email) => _emails.Add(email);
}

class LikeADatabase : IAccounts                               // with a unique index, like the real one
{
    private readonly HashSet<string> _index = new(StringComparer.OrdinalIgnoreCase);
    public void Add(string email)
    {
        if (!_index.Add(email)) throw new InvalidOperationException("UNIQUE constraint failed: Users.Email");
    }
}
