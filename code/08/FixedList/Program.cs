IList<int> numbers = new int[] { 1, 2, 3 };         // an array is an IList<int>: it compiles
numbers[0] = 10;
Console.WriteLine($"changed: {string.Join(", ", numbers)}");
Console.WriteLine($"IsReadOnly: {numbers.IsReadOnly}");
try { numbers.Add(4); }
catch (NotSupportedException e) { Console.WriteLine($"Add: {e.Message}"); }
