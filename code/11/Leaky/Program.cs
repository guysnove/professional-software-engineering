var open = new OpenProject();
open.Tasks.Add("Write text"); open.OpenCount++;
open.Tasks.Add("Order logo");                         // somebody forgot: OpenCount++
open.Done.Add("Write text"); open.OpenCount--;
Console.WriteLine($"open:   {open.OpenCount} tasks left, says the counter");

var closed = new Project();
closed.Add("Write text");
closed.Add("Order logo");
closed.Complete("Write text");
Console.WriteLine($"closed: {closed.OpenCount} task left, says the counter");
try { closed.Complete("Buy a horse"); } catch (InvalidOperationException e) { Console.WriteLine($"closed: {e.Message}"); }

// Everybody may change everything.
class OpenProject
{
    public List<string> Tasks = [];
    public HashSet<string> Done = [];
    public int OpenCount;
}

// The data is private. The methods keep the rules.
class Project
{
    private readonly List<string> _tasks = [];
    private readonly HashSet<string> _done = [];

    public IReadOnlyList<string> Tasks => _tasks;
    public int OpenCount => _tasks.Count - _done.Count;

    public void Add(string title)
    {
        if (string.IsNullOrWhiteSpace(title) || _tasks.Contains(title)) throw new InvalidOperationException($"“{title}” cannot be added.");
        _tasks.Add(title);
    }

    public void Complete(string title)
    {
        if (!_tasks.Contains(title)) throw new InvalidOperationException($"There is no task “{title}”.");
        _done.Add(title);
    }
}
