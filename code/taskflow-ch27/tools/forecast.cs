// Does the order of the plan fit, and when will it probably be finished?
//   dotnet run tools/forecast.cs 8 10 13        (the points that were finished in the last steps, or a guess)
int[] past = args.Select(Number).ToArray();
if (past.Length == 0 || past.Any(p => p < 0) || past.Sum() == 0) { Console.WriteLine("Which points were finished in the last steps? For example: 8 10 13"); return 1; }

var stories = File.ReadLines("docs/planning/backlog.csv").Skip(1).Select(line => line.Split(','))
    .Select(f => (Id: f[0], Title: f[1], Points: Number(f[2]), Priority: f[3], Needs: f[4])).ToList();
var planned = stories.Where(s => s.Priority != "Won't").ToList();

// 1. Nothing may come before what it needs.
var there = new HashSet<string> { "" };
int problems = 0;
foreach (var s in planned)
{
    if (!there.Contains(s.Needs)) { Console.WriteLine($"{s.Id} comes too early: it needs {s.Needs}."); problems++; }
    if (s.Points > 8) { Console.WriteLine($"{s.Id} is too large ({s.Points} points). Divide it."); problems++; }
    there.Add(s.Id);
}

// 2. 10,000 possible futures, put together from steps such as we have had.
int left = planned.Sum(s => s.Points);
var random = new Random(1);
int[] results = Enumerable.Range(0, 10_000).Select(_ => Steps()).Order().ToArray();
Console.WriteLine($"{planned.Count} stories, {left} points. Not in this plan: {string.Join(", ", stories.Except(planned).Select(s => s.Title))}");
foreach (int percent in new[] { 50, 85, 95 })
    Console.WriteLine($"{percent} of 100 futures need at most {results[results.Length * percent / 100 - 1]} steps");
return problems;

static int Number(string text) => int.Parse(text, System.Globalization.CultureInfo.InvariantCulture);

int Steps()
{
    int steps = 0;
    for (int done = 0; done < left; steps++) done += past[random.Next(past.Length)];
    return steps;
}
