var shared = new Counter();
Console.WriteLine("each for itself: " + string.Join(" ", Visits(new Copy(new Counter()), new Copy(new Counter()))));
Console.WriteLine("one in common:   " + string.Join(" ", Visits(new Copy(shared), new Copy(shared))));

// Six visitors, handed out in turn, as a load balancer does it.
static IEnumerable<int> Visits(params Copy[] copies) => Enumerable.Range(0, 6).Select(i => copies[i % copies.Length].Visit()).ToList();

class Counter { public int Value { get; set; } }

class Copy(Counter counter) { public int Visit() => ++counter.Value; }
