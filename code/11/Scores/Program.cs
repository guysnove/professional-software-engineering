var scores = new Scores();
scores.Add("Ana", 7);
scores.Add("Ben", 9);
scores.Add("Ana", 4);
Console.WriteLine($"{scores.Best} {scores.Total("Ana")} {scores.Count}");

class Scores
{
    private readonly Dictionary<string, int> _totals = [];

    public int Count => _totals.Count;
    public string? Best => _totals.Count == 0 ? null : _totals.MaxBy(t => t.Value).Key;
    public int Total(string name) => _totals.GetValueOrDefault(name);
    public void Add(string name, int points) => _totals[name] = Total(name) + points;
}
