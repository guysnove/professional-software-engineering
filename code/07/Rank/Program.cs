static int Rank(string priority) => priority.ToLowerInvariant() switch
{
    "high" => 0,
    "medium" => 1,
    "low" => 2,
    _ => throw new ArgumentException($"Unknown priority: {priority}"),
};

static string[] Sorted(string[] priorities) => priorities.OrderBy(Rank).ToArray();

static bool MoreUrgent(string a, string b) => Rank(a) < Rank(b);

Console.WriteLine(string.Join(" ", Sorted(["Low", "High", "Medium"])));
Console.WriteLine(MoreUrgent("High", "Low"));
