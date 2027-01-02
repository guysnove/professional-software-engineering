// Each object gets a number when it is created. So we can see who shares one.
var app = new App();
for (int request = 1; request <= 2; request++)
{
    var scope = new Scope(app);                          // ASP.NET Core does this for each request
    Console.WriteLine($"Request {request}");
    foreach (string who in new[] { "page", "menu" })
        Console.WriteLine($"  {who}: transient {scope.Get("transient")}, scoped {scope.Get("scoped")}, singleton {scope.Get("singleton")}");
}

class Thing { private static int _last; public int Number { get; } = ++_last; public override string ToString() => "#" + Number; }

class App { public Dictionary<string, Thing> ForAll { get; } = []; }

class Scope(App app)
{
    private readonly Dictionary<string, Thing> _mine = [];

    public Thing Get(string lifetime) => lifetime switch
    {
        "singleton" => Remember(app.ForAll, lifetime),   // one for the whole app
        "scoped" => Remember(_mine, lifetime),           // one for this request
        _ => new Thing(),                                // a new one each time
    };

    private static Thing Remember(Dictionary<string, Thing> store, string key) =>
        store.TryGetValue(key, out var thing) ? thing : store[key] = new Thing();
}
