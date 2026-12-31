var queue = new Ring(3);
queue.Enqueue("A"); queue.Enqueue("B"); queue.Enqueue("C");
Check("first out", "A", queue.Dequeue());
queue.Enqueue("D");                               // goes into the free place at the start
Check("then", "B", queue.Dequeue());
Check("then", "C", queue.Dequeue());
Check("then", "D", queue.Dequeue());

static void Check(string what, object expected, object actual) =>
    Console.WriteLine($"{(expected.Equals(actual) ? "ok   " : "WRONG")} {what}: expected {expected}, got {actual}");

// A queue in a fixed array. Both positions go around in a circle.
class Ring(int size)
{
    private readonly string[] _items = new string[size];
    private int _head, _tail, _count;

    public void Enqueue(string item)
    {
        if (_count == _items.Length) throw new InvalidOperationException("The queue is full.");
        _items[_tail] = item;
        _tail = (_tail + 1) % _items.Length;      // after the last place comes place 0
        _count++;
    }

    public string Dequeue()
    {
        if (_count == 0) throw new InvalidOperationException("The queue is empty.");
        string item = _items[_head];
        _head = (_head + 1) % _items.Length;
        _count--;
        return item;
    }
}
