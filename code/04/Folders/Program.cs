Check("3 factorial", 6L, Factorial(3));
Check("20 factorial", 2432902008176640000L, Factorial(20));

var photos = new Folder("photos", [400, 300], [new Folder("summer", [200], [])]);
var home = new Folder("home", [100], [photos, new Folder("empty", [], [])]);
Check("size of home", 1000, Size(home));

// 4! = 4 x 3 x 2 x 1
static long Factorial(int n)
{
    if (n <= 1) return 1;              // the smallest case: answer directly
    return n * Factorial(n - 1);       // a smaller copy of the same problem
}

// A folder holds files, and folders that hold files, and folders...
static int Size(Folder folder)
{
    int size = folder.Files.Sum();
    foreach (Folder inner in folder.Folders) size += Size(inner);
    return size;
}

static void Check(string what, object expected, object actual) =>
    Console.WriteLine($"{(expected.Equals(actual) ? "ok   " : "WRONG")} {what}: expected {expected}, got {actual}");

record Folder(string Name, int[] Files, Folder[] Folders);
