var heap = new MinHeap();
foreach (int x in new[] { 5, 3, 8, 1, 9, 1 }) heap.Push(x);

var order = new List<int>();
while (heap.Count > 0) order.Add(heap.Pop());
Check("smallest first", "1 1 3 5 8 9", string.Join(" ", order));

static void Check(string what, object expected, object actual) =>
    Console.WriteLine($"{(expected.Equals(actual) ? "ok   " : "WRONG")} {what}: expected {expected}, got {actual}");

class MinHeap
{
    private readonly List<int> items = new();
    public int Count => items.Count;

    public void Push(int value)
    {
        items.Add(value);                                    // the next free place
        int i = items.Count - 1;
        while (i > 0 && items[i] < items[(i - 1) / 2])       // smaller than its parent?
        {
            Swap(i, (i - 1) / 2);
            i = (i - 1) / 2;
        }
    }

    public int Pop()
    {
        int top = items[0];
        items[0] = items[^1];                                // the last one goes to the top
        items.RemoveAt(items.Count - 1);
        int i = 0;
        while (true)                                         // and sinks
        {
            int child = 2 * i + 1;
            if (child >= items.Count) return top;
            if (child + 1 < items.Count && items[child + 1] < items[child]) child++;
            if (items[i] <= items[child]) return top;
            Swap(i, child);
            i = child;
        }
    }

    private void Swap(int a, int b) => (items[a], items[b]) = (items[b], items[a]);
}
