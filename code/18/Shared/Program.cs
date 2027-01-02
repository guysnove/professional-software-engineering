var shared = new List<string>();                              // one database for all tests

var tests = new (string Name, Func<bool> Run)[]
{
    ("a new user has no tasks    ", () => shared.Count == 0),
    ("one added task is the only ", () => { shared.Add("Pay rent"); return shared.Count == 1; }),
};

Run("in this order", tests);
Run("and again", tests);
shared.Clear();
Run("the other way around", tests.Reverse());

// The repair: each test makes its own user, and looks only at this user's tasks.
var own = new (string Name, Func<bool> Run)[]
{
    ("a new user has no tasks    ", () => { string me = NewUser(); return Mine(me) == 0; }),
    ("one added task is the only ", () => { string me = NewUser(); shared.Add(me + ": Pay rent"); return Mine(me) == 1; }),
};
Run("with data of their own", own);
Run("and again", own.Reverse());

static string NewUser() => $"ana-{Guid.NewGuid():N}";
int Mine(string me) => shared.Count(t => t.StartsWith(me));

static void Run(string title, IEnumerable<(string Name, Func<bool> Run)> tests) =>
    Console.WriteLine($"{title,-24}" + string.Join("  ", tests.Select(t => $"{t.Name.Trim()}: {(t.Run() ? "green" : "RED")}")));
