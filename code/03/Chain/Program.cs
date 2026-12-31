var list = new Chain();
list.AddFirst("Cleo");
list.AddFirst("Ben");
list.AddFirst("Ana");
Console.WriteLine(list);

list.Remove("Ben");
Console.WriteLine(list);
Console.WriteLine($"Removed Zoe? {list.Remove("Zoe")}");

// Each node knows its value and the next node.
class Node(string value, Node? next)
{
    public string Value = value;
    public Node? Next = next;
}

class Chain
{
    private Node? _head;

    // Nothing moves: a new node points to the old first one.
    public void AddFirst(string value) => _head = new Node(value, _head);

    public bool Remove(string value)
    {
        Node? before = null;
        for (var node = _head; node is not null; node = node.Next)
        {
            if (node.Value == value)
            {
                if (before is null) _head = node.Next;      // it was the first node
                else before.Next = node.Next;               // jump over it
                return true;
            }
            before = node;
        }
        return false;
    }

    public override string ToString()
    {
        string text = "";
        for (var node = _head; node is not null; node = node.Next) text += node.Value + " -> ";
        return text + "end";
    }
}
