const int N = 2000;

var good = new Dictionary<GoodKey, int>();
for (int i = 0; i < N; i++) good[new GoodKey(i)] = i;
Console.WriteLine($"Good hash code: {Counter.Compared:N0} comparisons to add {N:N0} keys");

Counter.Compared = 0;
var bad = new Dictionary<BadKey, int>();
for (int i = 0; i < N; i++) bad[new BadKey(i)] = i;
Console.WriteLine($"Always 42:      {Counter.Compared:N0} comparisons to add {N:N0} keys");
Console.WriteLine($"Still correct:  key 1234 gives {bad[new BadKey(1234)]}");

static class Counter { public static long Compared; }

record GoodKey(int Id)
{
    public virtual bool Equals(GoodKey? other) { Counter.Compared++; return other is not null && Id == other.Id; }
    public override int GetHashCode() => Id.GetHashCode();
}

record BadKey(int Id)
{
    public virtual bool Equals(BadKey? other) { Counter.Compared++; return other is not null && Id == other.Id; }
    public override int GetHashCode() => 42;      // allowed, but every key lands in the same bucket
}
