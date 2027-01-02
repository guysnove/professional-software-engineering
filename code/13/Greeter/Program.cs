Console.WriteLine(new Greeter(new StoppedClock(8)).Greet("Ana"));

class Greeter(TimeProvider clock)
{
    public string Greet(string name) => clock.GetUtcNow().Hour switch
    {
        < 12 => $"Good morning, {name}!",
        < 18 => $"Good afternoon, {name}!",
        _ => $"Good evening, {name}!",
    };
}

class StoppedClock(int hour) : TimeProvider { public override DateTimeOffset GetUtcNow() => new(2027, 3, 1, hour, 0, 0, TimeSpan.Zero); }
