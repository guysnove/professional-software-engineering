// 200,000 tasks of 2,000 users. How many open tasks of user 42 are overdue? We count the rows that we must look at.
var random = new Random(14);
Row[] table = [.. Enumerable.Range(0, 200_000).Select(_ => new Row(random.Next(1, 2001), random.Next(0, 730), random.Next(2) == 0))];

int looked = 0, found = 0;
foreach (Row r in table) { looked++; if (r.User == 42 && r.Day < 322 && !r.Done) found++; }
Console.WriteLine($"without an index: {looked,7:N0} rows looked at, {found} found");

// The index: the same rows, sorted by user and then by day.
Row[] index = [.. table.OrderBy(r => r.User).ThenBy(r => r.Day)];
looked = found = 0;
int low = 0, high = index.Length;
while (low < high)                                                       // find the first row of user 42
{
    int middle = (low + high) / 2;
    looked++;
    if (index[middle].User < 42) low = middle + 1; else high = middle;
}
for (int i = low; index[i].User == 42 && index[i].Day < 322; i++) { looked++; if (!index[i].Done) found++; }
Console.WriteLine($"with the index:   {looked,7:N0} rows looked at, {found} found");

record struct Row(int User, int Day, bool Done);
