// An index of titles by each of their words. Design 1: one module for each step, and shared data.
string[] titles = ["War and Peace", "The Old Man and the Sea"];
Reader.Read(titles);
Rotator.Rotate();
Sorter.Sort();
Printer.Print();

// Shared by all: the letters of all lines in one long list.
static class Store
{
    public static List<char> Letters = [];
    public static List<int> LineStart = [];
    public static List<(int Line, int At)> Turns = [];
    public static int LineEnd(int line) => line + 1 < LineStart.Count ? LineStart[line + 1] : Letters.Count;
}

static class Reader
{
    public static void Read(string[] lines)
    {
        foreach (string line in lines) { Store.LineStart.Add(Store.Letters.Count); Store.Letters.AddRange(line); }
    }
}

static class Rotator
{
    public static void Rotate()
    {
        for (int line = 0; line < Store.LineStart.Count; line++)
            for (int i = Store.LineStart[line]; i < Store.LineEnd(line); i++)
                if (i == Store.LineStart[line] || Store.Letters[i - 1] == ' ') Store.Turns.Add((line, i));
    }
}

static class Sorter
{
    public static void Sort() => Store.Turns = [.. Store.Turns.OrderBy(Text, StringComparer.OrdinalIgnoreCase)];

    private static string Text((int Line, int At) turn)
    {
        int start = Store.LineStart[turn.Line];
        string end = new([.. Store.Letters[turn.At..Store.LineEnd(turn.Line)]]);
        return turn.At == start ? end : end + " " + new string([.. Store.Letters[start..(turn.At - 1)]]);
    }
}

static class Printer
{
    public static void Print()
    {
        foreach (var (line, at) in Store.Turns)
        {
            for (int i = at; i < Store.LineEnd(line); i++) Console.Write(Store.Letters[i]);
            if (at > Store.LineStart[line]) Console.Write(" | ");
            for (int i = Store.LineStart[line]; i < at - 1; i++) Console.Write(Store.Letters[i]);
            Console.WriteLine();
        }
    }
}
