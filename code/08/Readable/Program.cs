IReadOnlyStore store = new Archive(["contract", "invoice"]);
Console.WriteLine(store.Find("invoice"));

interface IReadOnlyStore { string Find(string name); }
interface IStore : IReadOnlyStore { void Add(string name); }

class Archive(string[] names) : IReadOnlyStore
{
    public string Find(string name) => names.Contains(name) ? $"found {name}" : "not found";
}

class Folder : IStore
{
    readonly List<string> names = new();
    public string Find(string name) => names.Contains(name) ? $"found {name}" : "not found";
    public void Add(string name) => names.Add(name);
}
