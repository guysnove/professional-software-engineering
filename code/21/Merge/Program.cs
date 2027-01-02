string[] before = ["Items:    100", "Tax:      20 percent", "Printed:  in black"];
string[] ana    = ["Items:    100", "Tax:      20 percent", "Printed:  in color"];
string[] ben    = ["Items:    100", "Tax:      from the settings", "Printed:  in black"];
string[] clara  = ["Items:    100", "Tax:      19 percent", "Printed:  in black"];

Show("Ana and Ben", ana, ben);
Show("Ben and Clara", ben, clara);

void Show(string title, string[] a, string[] b)
{
    Console.WriteLine(title + ":");
    for (int i = 0; i < before.Length; i++) Console.WriteLine("  " + Combine(before[i], a[i], b[i]));
}

// Three versions of a line: how it was, and what each of the two has made of it.
static string Combine(string before, string a, string b)
{
    if (a == b) return a;             // both the same
    if (a == before) return b;        // only b has changed it
    if (b == before) return a;        // only a has changed it
    return $"CONFLICT: “{a}” or “{b}”?";
}
