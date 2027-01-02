ISettings settings = new NotebookSettings(new Notebook());
settings.Set("color", "red");
settings.Set("size", "12");
settings.Set("color", "blue");
Console.WriteLine($"{settings.Get("color")} {settings.Get("size")} {settings.Get("font") ?? "nothing"}");

interface ISettings { string? Get(string name); void Set(string name, string value); }

// The old class: it can only store lines of text.
class Notebook { public List<string> Lines { get; } = []; }

class NotebookSettings(Notebook notebook) : ISettings
{
    public string? Get(string name) =>
        notebook.Lines.FirstOrDefault(l => l.StartsWith(name + "="))?[(name.Length + 1)..];

    public void Set(string name, string value)
    {
        notebook.Lines.RemoveAll(l => l.StartsWith(name + "="));
        notebook.Lines.Add($"{name}={value}");
    }
}
