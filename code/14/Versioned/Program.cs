var note = new Note("Hello");
var (text, version) = note.Read();
Console.WriteLine($"{note.TrySave(text + " Ana", version)} {note.TrySave(text + " Ben", version)} {note.Read().Text}");

class Note(string text)
{
    private string _text = text;
    private int _version = 1;
    public (string Text, int Version) Read() => (_text, _version);
    public bool TrySave(string text, int versionRead)
    {
        if (versionRead != _version) return false;
        _text = text;
        _version++;
        return true;
    }
}
