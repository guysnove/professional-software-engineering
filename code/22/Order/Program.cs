var stories = new Story[]
{
    new("Assign a task",          Value: 9, Size: 3, Needs: "Only members see it"),
    new("Only members see it",    Value: 8, Size: 5, Needs: "Create a team"),
    new("Create a team",          Value: 6, Size: 5, Needs: null),
    new("Leave a team",           Value: 4, Size: 3, Needs: "Create a team"),
    new("Overview for the lead",  Value: 7, Size: 8, Needs: "Assign a task"),
};

Show("Only by value for each point:", stories.OrderByDescending(s => (double)s.Value / s.Size));

var order = new List<Story>();
while (order.Count < stories.Length)
    order.Add(stories.Except(order)
                     .Where(s => s.Needs is null || order.Any(o => o.Title == s.Needs))      // what it needs is there
                     .MaxBy(s => (double)s.Value / s.Size)!);
Show("And nothing before what it needs:", order);

static void Show(string title, IEnumerable<Story> list)
{
    Console.WriteLine(title);
    foreach (var s in list) Console.WriteLine($"  {s.Title}");
}

record Story(string Title, int Value, int Size, string? Needs);
