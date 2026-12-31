var tree = new SearchTree();
foreach (int key in new[] { 50, 30, 70, 20, 40, 60, 80 }) tree.Add(key);

Check("sorted", "20 30 40 50 60 70 80", string.Join(" ", tree.InOrder()));
Check("60 is there", true, tree.Contains(60));
Check("65 is not", false, tree.Contains(65));
Check("add 60 again", false, tree.Add(60));
Check("height, mixed order", 3, tree.Height);

var line = new SearchTree();
foreach (int key in new[] { 20, 30, 40, 50, 60, 70, 80 }) line.Add(key);
Check("height, sorted order", 7, line.Height);

static void Check(string what, object expected, object actual) =>
    Console.WriteLine($"{(expected.Equals(actual) ? "ok   " : "WRONG")} {what}: expected {expected}, got {actual}");

class SearchTree
{
    private class Node(int key) { public int Key = key; public Node? Left, Right; }
    private Node? root;

    public bool Add(int key)
    {
        if (root is null) { root = new Node(key); return true; }
        Node at = root;
        while (true)
        {
            if (key == at.Key) return false;                 // it is there already
            Node? next = key < at.Key ? at.Left : at.Right;
            if (next is null)                                // a free place
            {
                if (key < at.Key) at.Left = new Node(key); else at.Right = new Node(key);
                return true;
            }
            at = next;
        }
    }

    public bool Contains(int key)
    {
        Node? at = root;
        while (at is not null && at.Key != key) at = key < at.Key ? at.Left : at.Right;
        return at is not null;
    }

    public List<int> InOrder() { var keys = new List<int>(); Visit(root, keys); return keys; }

    private static void Visit(Node? node, List<int> keys)
    {
        if (node is null) return;
        Visit(node.Left, keys);                              // all smaller keys
        keys.Add(node.Key);
        Visit(node.Right, keys);                             // all larger keys
    }

    public int Height => HeightOf(root);
    private static int HeightOf(Node? node) => node is null ? 0 : 1 + Math.Max(HeightOf(node.Left), HeightOf(node.Right));
}
