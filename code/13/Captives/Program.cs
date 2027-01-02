var services = new Dictionary<string, (string Life, string[] Needs)>
{
    ["Notifier"] = ("singleton", ["Database", "Clock"]),
    ["Database"] = ("scoped", []),
    ["Clock"] = ("singleton", []),
};
Console.WriteLine(string.Join("; ", Captives(services)));

static List<string> Captives(Dictionary<string, (string Life, string[] Needs)> services)
{
    var found = new List<string>();
    foreach (var (name, (life, needs)) in services)
        foreach (string need in needs)
            if (life == "singleton" && services[need].Life == "scoped") found.Add($"{name} holds {need}");
    return found;
}
