using System.Text.RegularExpressions;

(string Words, string Question)[] rules =
[
    ("fast|quick|quickly|instant|instantly", "How fast? Give a number."),
    ("easy|easily|simple|intuitive", "For whom? How would we check it?"),
    ("everything|always|never|all", "Really all? Are there exceptions?"),
    ("soon|before|later", "How long exactly?"),
    ("like", "Like it in which way?"),
];
string[] wishes =
[
    "I want to be notified about everything.",
    "Notifications should be instant.",
    "Teams should work like in our chat program.",
    "Nobody may see client work of other teams.",
    "Remind me before things are due.",
];

foreach (string wish in wishes)
{
    Console.WriteLine(wish);
    foreach (var (words, question) in rules)
        foreach (Match m in Regex.Matches(wish, $@"\b({words})\b", RegexOptions.IgnoreCase))
            Console.WriteLine($"    {m.Value}: {question}");
}
