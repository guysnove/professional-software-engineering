int[] past = [13, 18, 9, 16, 15, 11];            // points that were really finished, sprint by sprint
int left = 47;
Console.WriteLine($"On average {past.Average():0.0} points: {left / past.Average():0.0} sprints");

var random = new Random(1);
var results = Enumerable.Range(0, 10_000).Select(_ => OnePossibleFuture()).Order().ToArray();
foreach (int percent in new[] { 50, 85, 95 })
    Console.WriteLine($"In {percent} of 100 futures, it is finished after at most {results[results.Length * percent / 100 - 1]} sprints");

int OnePossibleFuture()
{
    int done = 0, sprints = 0;
    while (done < left)
    {
        done += past[random.Next(past.Length)];      // some sprint like one of those that we have had
        sprints++;
    }
    return sprints;
}
