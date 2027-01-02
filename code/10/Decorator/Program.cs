// The same wrappers in two orders. Which times does each one see?
foreach (bool timerOutside in new[] { true, false })
{
    var slow = new SlowRates();
    var timer = new TimedRates(timerOutside ? new CachedRates(slow) : slow);
    IRates rates = timerOutside ? timer : new CachedRates(timer);

    decimal dollars = 0;
    for (int i = 0; i < 1000; i++) dollars += 10 * rates.Get("EUR", "USD");

    Console.WriteLine($"timer {(timerOutside ? "outside" : "inside "),-8} {dollars:0} USD, slow calls: {slow.Calls}, the timer saw {timer.Seen} calls");
}

interface IRates { decimal Get(string from, string to); }

// Imagine a call through the internet that takes 300 milliseconds.
class SlowRates : IRates
{
    public int Calls { get; private set; }
    public decimal Get(string from, string to) { Calls++; return 1.08m; }
}

// Decorator 1: remembers the answers.
class CachedRates(IRates inner) : IRates
{
    private readonly Dictionary<(string, string), decimal> _known = [];

    public decimal Get(string from, string to)
    {
        if (!_known.TryGetValue((from, to), out decimal rate))
            _known[(from, to)] = rate = inner.Get(from, to);
        return rate;
    }
}

// Decorator 2: measures. Here it only counts, so that the output is the same each time.
class TimedRates(IRates inner) : IRates
{
    public int Seen { get; private set; }
    public decimal Get(string from, string to) { Seen++; return inner.Get(from, to); }
}
