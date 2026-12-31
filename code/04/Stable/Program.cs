// 40 tasks, numbered in the order in which they were added. There are only three due days.
var tasks = Enumerable.Range(1, 40).Select(i => (Number: i, Day: i * 7 % 3)).ToArray();

var byLinq = tasks.OrderBy(t => t.Day);
var byArray = tasks.ToArray();
Array.Sort(byArray, (a, b) => a.Day.CompareTo(b.Day));

Console.WriteLine("OrderBy:    " + string.Join(" ", byLinq.Where(t => t.Day == 0).Select(t => t.Number)));
Console.WriteLine("Array.Sort: " + string.Join(" ", byArray.Where(t => t.Day == 0).Select(t => t.Number)));
