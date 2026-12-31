var title = new HashSet<string>(["Fix", "login", "bug"], StringComparer.OrdinalIgnoreCase);

Console.WriteLine($"Add LOGIN again: {title.Add("LOGIN")}, so there are still {title.Count} words");

var wanted = new HashSet<string>(["bug", "login"]);
Console.WriteLine($"Are all wanted words in the title? {wanted.IsSubsetOf(title)}");

wanted.Add("page");
Console.WriteLine($"And with page? {wanted.IsSubsetOf(title)}");

// Skip what you have seen before: one call checks and remembers.
var seen = new HashSet<int>();
foreach (int id in new[] { 7, 3, 7, 9, 3 })
    if (!seen.Add(id)) Console.WriteLine($"{id} came before");
