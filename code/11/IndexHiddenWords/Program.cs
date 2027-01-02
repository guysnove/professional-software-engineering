// Design 2 after the change: one new class, and line 3.
string[] titles = ["War and Peace", "The Old Man and the Sea"];
ILines lines = new WordLines();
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

// Hides how the lines are stored: now as a list of words for each line.
class WordLines : ILines
{
    private readonly List<string[]> _lines = [];

    public void Add(string[] words) => _lines.Add(words);
    public int Count => _lines.Count;
    public int WordsIn(int line) => _lines[line].Length;
    public string Word(int line, int word) => _lines[line][word];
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
