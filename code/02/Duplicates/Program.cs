List<Customer> sample =
[
    new(1, "Ana Silva",    "ana@example.com"),
    new(2, "Ben Okafor",   "ben@example.com"),
    new(3, "ANA SILVA",    " Ana@Example.com "),   // other capitals, extra spaces
    new(4, "Chloe Martin", "chloe@example.com"),
    new(5, "Ben O.",       "BEN@example.com"),     // another name, the same address
    new(6, "No E-mail",    ""),                    // nothing there
];
Customer solo = new(1, "Solo", "solo@example.com");

foreach (var (a, b) in FindPairs(sample))
    Console.WriteLine($"Same customer: {a.Id} {a.Name} and {b.Id} {b.Name}");

Check("pairs in the sample", 2, FindPairs(sample).Count);
Check("pairs in an empty list", 0, FindPairs([]).Count);
Check("pairs with one customer", 0, FindPairs([solo]).Count);

// Our definition: the same customer means the same e-mail address,
// without spaces at the ends, and with small letters only.
static string Key(string? email) => (email ?? "").Trim().ToLowerInvariant();

static bool SameCustomer(Customer a, Customer b) =>
    Key(a.Email) != "" && Key(a.Email) == Key(b.Email);

static List<(Customer, Customer)> FindPairs(List<Customer> customers)
{
    var pairs = new List<(Customer, Customer)>();
    for (int i = 0; i < customers.Count; i++)
    {
        for (int j = i + 1; j < customers.Count; j++)
        {
            if (SameCustomer(customers[i], customers[j]))
            {
                pairs.Add((customers[i], customers[j]));
            }
        }
    }
    return pairs;
}

// A tiny test: compare what we expect with what we get.
static void Check(string what, object expected, object actual)
{
    bool same = expected.Equals(actual);
    Console.WriteLine($"{(same ? "ok   " : "WRONG")} {what}: expected {expected}, got {actual}");
}

record Customer(int Id, string Name, string? Email);
