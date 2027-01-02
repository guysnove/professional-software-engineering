var box = new Container();
box.Add<IMail, ConsoleMail>();
box.Add<Texts, Texts>();
box.Add<Reminder, Reminder>();

var reminder = (Reminder)box.Get(typeof(Reminder));      // nobody has written “new Reminder”
reminder.Send("Ana");

// A container in a few lines. It reads from each constructor what is needed.
class Container
{
    private readonly Dictionary<Type, Type> _recipes = [];

    public void Add<TAsked, TGiven>() => _recipes[typeof(TAsked)] = typeof(TGiven);

    public object Get(Type asked, int depth = 0)
    {
        if (!_recipes.TryGetValue(asked, out Type? given)) throw new InvalidOperationException($"Nobody has registered {asked.Name}.");
        Console.WriteLine($"{new string(' ', depth * 2)}{asked.Name}: create a {given.Name}");
        var needs = given.GetConstructors()[0].GetParameters();
        object[] helpers = [.. needs.Select(p => Get(p.ParameterType, depth + 1))];      // first the helpers
        return Activator.CreateInstance(given, helpers)!;
    }
}

interface IMail { void Send(string text); }
class ConsoleMail : IMail { public void Send(string text) => Console.WriteLine($"Mail: {text}"); }
class Texts { public string Hello(string name) => $"Hello {name}, these are your tasks."; }
class Reminder(IMail mail, Texts texts) { public void Send(string name) => mail.Send(texts.Hello(name)); }
