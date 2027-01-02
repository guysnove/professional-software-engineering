int questions = 0;
var database = Enumerable.Range(1, 50).ToDictionary(id => id, id => id % 4);      // task -> number of its steps

// One question for each task
var slow = new Dictionary<int, int>();
foreach (int id in database.Keys) slow[id] = Ask([id])[id];
Report("one for each");

// One question for all of them together
var quick = Ask([.. database.Keys]);
Report("one for all");
Console.WriteLine($"The same result: {slow.All(s => quick[s.Key] == s.Value)}");

Dictionary<int, int> Ask(int[] ids)
{
    questions++;
    return ids.ToDictionary(id => id, id => database[id]);
}

void Report(string way)
{
    Console.WriteLine($"{way,-13} {questions,3} questions: {questions * 0.02,5:0.0} ms in the same program, {questions * 1.0,5:0.0} ms with a server next door, {questions * 30.0,6:0} ms far away");
    questions = 0;
}
