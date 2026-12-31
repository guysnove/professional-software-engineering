string[] titles = ["Fix login bug", "Login page design", "Write bug report"];
var index = BuildIndex(titles);

Console.WriteLine("login: " + string.Join(", ", index["login"]));
Console.WriteLine("bug:   " + string.Join(", ", index["bug"]));

// A caller tidies up its result.
Search(index, "login").Clear();
Check("tasks with login after that", 2, Search(index, "login").Count);

// For each word: the numbers of the tasks that contain it.
static Dictionary<string, List<int>> BuildIndex(string[] titles)
{
    var index = new Dictionary<string, List<int>>();
    for (int i = 0; i < titles.Length; i++)
    {
        foreach (string word in titles[i].ToLowerInvariant().Split(' ').Distinct())
        {
            if (!index.TryGetValue(word, out var numbers))
            {
                numbers = new List<int>();
                index[word] = numbers;
            }
            numbers.Add(i + 1);
        }
    }
    return index;
}

// Gives back a copy, so that a caller cannot change the index.
static List<int> Search(Dictionary<string, List<int>> index, string word) =>
    index.TryGetValue(word, out var numbers) ? new List<int>(numbers) : new List<int>();

static void Check(string what, object expected, object actual) =>
    Console.WriteLine($"{(expected.Equals(actual) ? "ok   " : "WRONG")} {what}: expected {expected}, got {actual}");
