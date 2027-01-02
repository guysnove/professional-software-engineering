var scope = new Scope();
var a = scope.Get("basket", () => new List<string>());
var b = scope.Get("basket", () => new List<string>());
Console.WriteLine(ReferenceEquals(a, b));

class Scope
{
    private readonly Dictionary<string, object> _made = [];

    public T Get<T>(string name, Func<T> create) where T : notnull
    {
        if (!_made.TryGetValue(name, out object? thing)) _made[name] = thing = create();
        return (T)thing;
    }
}
