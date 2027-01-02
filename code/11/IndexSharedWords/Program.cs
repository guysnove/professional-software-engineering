// Design 1 after the change: lines are stored as lists of words. All five classes are different now.
string[] titles = ["War and Peace", "The Old Man and the Sea"];
Reader.Read(titles);
Rotator.Rotate();
Sorter.Sort();
Printer.Print();

// Shared by all: now a list of words for each line.
static class Store
{
    public static List<string[]> Lines = [];
    public static List<(int Line, int First)> Turns = [];
}

static class Reader
{
    public static void Read(string[] lines)
    {
        foreach (string line in lines) Store.Lines.Add(line.Split(' '));
    }
}

static class Rotator
{
    public static void Rotate()
    {
        for (int line = 0; line < Store.Lines.Count; line++)
            for (int w = 0; w < Store.Lines[line].Length; w++) Store.Turns.Add((line, w));
    }
}

static class Sorter
{
    public static void Sort() => Store.Turns = [.. Store.Turns.OrderBy(Text, StringComparer.OrdinalIgnoreCase)];

    private static string Text((int Line, int First) turn)
    {
        string[] words = Store.Lines[turn.Line];
        return string.Join(' ', words.Skip(turn.First).Concat(words.Take(turn.First)));
    }
}

static class Printer
{
    public static void Print()
    {
        foreach (var (line, first) in Store.Turns)
        {
            string[] words = Store.Lines[line];
            Console.WriteLine(string.Join(' ', words.Skip(first)) + (first > 0 ? " | " + string.Join(' ', words.Take(first)) : ""));
        }
    }
}
