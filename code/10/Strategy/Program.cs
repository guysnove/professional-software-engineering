// Three ways to choose an order for a list. All three give the same answers.
Job[] jobs = [new("Write report", 2, 5), new("Book train", 1, 9), new("Call Ben", 3, 1)];

// 1. A class for each way, behind one interface.
IOrder[] orders = [new ByDay(), new ByPriority()];
foreach (IOrder order in orders)
    Console.WriteLine($"{order.Name,-9} {Show(order.Sort(jobs))}");

// 2. A function for each way, in a dictionary.
var functions = new Dictionary<string, Func<Job[], IEnumerable<Job>>>
{
    ["day"] = list => list.OrderBy(j => j.Day),
    ["priority"] = list => list.OrderBy(j => j.Priority),
};
Console.WriteLine($"{"function",-9} {Show(functions["day"](jobs))}");

// 3. A plain switch.
static IEnumerable<Job> Sort(Job[] list, string by) => by switch
{
    "priority" => list.OrderBy(j => j.Priority),
    _ => list.OrderBy(j => j.Day),
};
Console.WriteLine($"{"switch",-9} {Show(Sort(jobs, "day"))}");

static string Show(IEnumerable<Job> list) => string.Join(" | ", list.Select(j => j.Title));

record Job(string Title, int Priority, int Day);

interface IOrder { string Name { get; } IEnumerable<Job> Sort(Job[] jobs); }
class ByDay : IOrder { public string Name => "day"; public IEnumerable<Job> Sort(Job[] jobs) => jobs.OrderBy(j => j.Day); }
class ByPriority : IOrder { public string Name => "priority"; public IEnumerable<Job> Sort(Job[] jobs) => jobs.OrderBy(j => j.Priority); }
