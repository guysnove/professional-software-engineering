// The same index. Design 2: each module hides one decision.
string[] titles = ["War and Peace", "The Old Man and the Sea"];
ILines lines = new PackedLines();
Reader.Read(titles, lines);
Printer.Print(new Sorter(new Rotator(lines)));

// What the others need to know about lines: they consist of words.
interface ILines
{
    void Add(string[] words);
    int Count { get; }
    int WordsIn(int line);
    string Word(int line, int word);
}

// Hides how the lines are stored: the letters of all lines in one long list.
class PackedLines : ILines
{
    private readonly List<char> _letters = [];
    private readonly List<List<(int Start, int Length)>> _words = [];

    public int Count => _words.Count;
    public int WordsIn(int line) => _words[line].Count;
    public string Word(int line, int word)
    {
        var (start, length) = _words[line][word];
        return new([.. _letters[start..(start + length)]]);
    }

    public void Add(string[] words)
    {
        _words.Add([]);
        foreach (string w in words) { _words[^1].Add((_letters.Count, w.Length)); _letters.AddRange(w); }
    }
}

// Hides what the input looks like.
static class Reader
{
    public static void Read(string[] titles, ILines lines)
    {
        foreach (string title in titles) lines.Add(title.Split(' ', StringSplitOptions.RemoveEmptyEntries));
    }
}

// Hides how a turned line is stored: only as two numbers.
class Rotator(ILines lines)
{
    private readonly List<(int Line, int First)> _turns =
        [.. Enumerable.Range(0, lines.Count).SelectMany(l => Enumerable.Range(0, lines.WordsIn(l)).Select(w => (l, w)))];

    public int Count => _turns.Count;
    public string Text(int turn)
    {
        var (line, first) = _turns[turn];
        int n = lines.WordsIn(line);
        var words = Enumerable.Range(first, n).Select(w => w == n ? "| " + lines.Word(line, 0) : lines.Word(line, w % n));
        return string.Join(' ', words);
    }
}

// Hides how and when sorting happens.
class Sorter(Rotator rotator)
{
    private readonly List<int> _order =
        [.. Enumerable.Range(0, rotator.Count).OrderBy(t => rotator.Text(t).Replace("| ", ""), StringComparer.OrdinalIgnoreCase)];

    public IEnumerable<string> Texts => _order.Select(rotator.Text);
}

// Hides what the output looks like.
static class Printer
{
    public static void Print(Sorter sorter)
    {
        foreach (string text in sorter.Texts) Console.WriteLine(text);
    }
}
