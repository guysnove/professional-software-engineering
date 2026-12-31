static void InsertAt(string[] items, int count, int index, string value)
{
    for (int i = count; i > index; i--)
    {
        items[i] = items[i - 1];
    }
    items[index] = value;
}

string[] names = ["Ana", "Ben", "Dan", "", ""];
InsertAt(names, 3, 2, "Cat");
Console.WriteLine(string.Join(", ", names));
