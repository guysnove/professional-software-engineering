static Func<string, int> Remember(Func<string, int> ask, int seconds, Func<int> now)
{
    var notes = new Dictionary<string, (int Value, int Until)>();
    return key =>
    {
        if (notes.TryGetValue(key, out var note) && now() < note.Until) return note.Value;
        int value = ask(key);
        notes[key] = (value, now() + seconds);
        return value;
    };
}

int questions = 0;
var price = Remember(what => { questions++; return what.Length; }, 30, () => 0);
Console.WriteLine($"{price("cake")} {price("cake")} {questions}");
