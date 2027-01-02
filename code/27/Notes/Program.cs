int now = 0, questions = 0;                                    // our own clock, in seconds
var price = new Dictionary<string, int> { ["cake"] = 10 };     // the truth
var notes = new Dictionary<string, (int Value, int Until)>();  // the notes on the fridge

Show("the first time");
Show("once more");
price["cake"] = 12;
Show("the price has changed");
now += 60;
Show("a minute later");
price["cake"] = 15; notes.Remove("cake");
Show("changed, and the note thrown away");

int Ask(string what)
{
    if (notes.TryGetValue(what, out var note) && now < note.Until) return note.Value;      // a hit
    questions++;
    int value = price[what];                                                               // a miss: ask, and write it down
    notes[what] = (value, now + 30);
    return value;
}

void Show(string when) => Console.WriteLine($"{when,-34} says {Ask("cake")}, the truth is {price["cake"]}, questions so far: {questions}");
