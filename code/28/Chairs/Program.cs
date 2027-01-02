foreach (var (name, tries, withKey) in new[] { ("once", 1, false), ("again if no answer", 4, false), ("again, with a key", 4, true) })
{
    var shop = new Shop();
    int confirmed = 0;
    for (int order = 1; order <= 10; order++)
        for (int attempt = 1; attempt <= tries; attempt++)
            if (shop.Reserve(withKey ? $"order-{order}" : null)) { confirmed++; break; }
    Console.WriteLine($"{name,-19} 10 orders, {confirmed,2} confirmed, {shop.Requests} requests, {shop.Reserved} chairs reserved");
}

class Shop
{
    private readonly HashSet<string> _known = [];
    public int Requests { get; private set; }
    public int Reserved { get; private set; }

    // true: the customer has got an answer. false: silence.
    public bool Reserve(string? key)
    {
        Requests++;
        if (Requests % 4 == 0) return false;                        // the request gets lost on the way there
        if (key is null || _known.Add(key)) Reserved++;             // a known key: done already, do nothing
        return Requests % 5 != 0;                                   // the answer gets lost on the way back
    }
}
