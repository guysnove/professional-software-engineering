Console.WriteLine("       n   once  halve     each   each x halve    each x each");
foreach (int n in new[] { 10, 100, 1_000, 10_000 })
    Console.WriteLine($"{n,8:N0} {Once(n),6} {Halve(n),6} {Each(n),8:N0} {EachHalve(n),14:N0} {EachEach(n),14:N0}");

static long Once(int n) => 1;                                 // such as items[0]

static long Halve(int n)                                      // such as binary search
{
    long steps = 0;
    for (int size = n; size > 1; size /= 2) steps++;
    return steps;
}

static long Each(int n)                                       // such as finding the largest
{
    long steps = 0;
    for (int i = 0; i < n; i++) steps++;
    return steps;
}

static long EachHalve(int n)                                  // such as merge sort
{
    long steps = 0;
    for (int size = n; size > 1; size /= 2)
        for (int i = 0; i < n; i++) steps++;
    return steps;
}

static long EachEach(int n)                                   // such as comparing all with all
{
    long steps = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) steps++;
    return steps;
}
