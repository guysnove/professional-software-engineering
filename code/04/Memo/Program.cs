foreach (int n in new[] { 10, 20, 30 })
{
    int calls = 0;
    long slow = Fib(n, ref calls);
    int smartCalls = 0;
    long quick = FibMemo(n, new Dictionary<int, long>(), ref smartCalls);
    Console.WriteLine($"Fib({n}) = {slow,7:N0}   {calls,9:N0} calls, or {smartCalls} with a memory   (same answer: {slow == quick})");
}

static long Fib(int n, ref int calls)
{
    calls++;
    return n < 2 ? n : Fib(n - 1, ref calls) + Fib(n - 2, ref calls);
}

static long FibMemo(int n, Dictionary<int, long> known, ref int calls)
{
    calls++;
    if (n < 2) return n;
    if (known.TryGetValue(n, out long answer)) return answer;      // calculated before
    answer = FibMemo(n - 1, known, ref calls) + FibMemo(n - 2, known, ref calls);
    known[n] = answer;                                             // keep it for later
    return answer;
}
