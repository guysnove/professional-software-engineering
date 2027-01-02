var list = new TaskList();
var counter = new Counter();
list.Completed += title => Console.WriteLine($"  log: {title}");
list.Completed += counter.Add;

list.Complete("Book train");
list.Complete("Call Ben");
Console.WriteLine($"The counter has seen {counter.Count}.");

list.Completed -= counter.Add;         // it does not want to hear more
list.Complete("Write report");
Console.WriteLine($"The counter has seen {counter.Count}.");

class TaskList
{
    public event Action<string>? Completed;

    public void Complete(string title) => Completed?.Invoke(title);     // it does not know who listens
}

class Counter
{
    public int Count { get; private set; }
    public void Add(string title) => Count++;
}
