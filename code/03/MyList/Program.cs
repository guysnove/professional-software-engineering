var list = new MyList();
foreach (string name in new[] { "Ana", "Ben", "Dan", "Eva", "Fay" }) list.Add(name);
Check("room after 5 names", 8, list.Capacity);

list.Insert(2, "Cat");
Check("position 2", "Cat", list.Get(2));
Check("position 3", "Dan", list.Get(3));
Check("names", 6, list.Count);

static void Check(string what, object expected, object actual) =>
    Console.WriteLine($"{(expected.Equals(actual) ? "ok   " : "WRONG")} {what}: expected {expected}, got {actual}");

// The idea inside List<T>: an array with some free room at the end.
class MyList
{
    private string[] _items = new string[4];
    public int Count { get; private set; }
    public int Capacity => _items.Length;

    public string Get(int index)
    {
        if (index < 0 || index >= Count) throw new ArgumentOutOfRangeException(nameof(index));
        return _items[index];                       // one calculation, one jump
    }

    public void Add(string item)
    {
        if (Count == _items.Length) Grow();
        _items[Count] = item;
        Count++;
    }

    public void Insert(int index, string item)
    {
        if (index < 0 || index > Count) throw new ArgumentOutOfRangeException(nameof(index));
        if (Count == _items.Length) Grow();
        for (int i = Count; i > index; i--) _items[i] = _items[i - 1];    // make room, from the end
        _items[index] = item;
        Count++;
    }

    private void Grow()
    {
        var bigger = new string[_items.Length * 2];
        Array.Copy(_items, bigger, Count);
        _items = bigger;
    }
}
