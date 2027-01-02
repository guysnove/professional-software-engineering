// The right program, and six copies with one small mistake each.
var mutants = new (string Mistake, Func<int, int> Fee)[]
{
    ("none (the right one)", m => m <= 30 ? 0 : Math.Min((m + 59) / 60 * 2, 12)),
    ("<= became <         ", m => m < 30 ? 0 : Math.Min((m + 59) / 60 * 2, 12)),
    ("30 became 31        ", m => m <= 31 ? 0 : Math.Min((m + 59) / 60 * 2, 12)),
    ("59 became 60        ", m => m <= 30 ? 0 : Math.Min((m + 60) / 60 * 2, 12)),
    ("* became /          ", m => m <= 30 ? 0 : Math.Min((m + 59) / 60 / 2, 12)),
    ("Min became Max      ", m => m <= 30 ? 0 : Math.Max((m + 59) / 60 * 2, 12)),
    ("12 became 13        ", m => m <= 30 ? 0 : Math.Min((m + 59) / 60 * 2, 13)),
};

Run("Two tests that run every line", fee => fee(10) == 0 && fee(600) == 12);
Run("Five tests, chosen at the edges", fee => fee(30) == 0 && fee(31) == 2 && fee(60) == 2 && fee(121) == 6 && fee(600) == 12);

void Run(string title, Func<Func<int, int>, bool> allGreen)
{
    Console.WriteLine(title);
    foreach (var (mistake, fee) in mutants)
        Console.WriteLine($"  {mistake}  {(allGreen(fee) ? "all tests are green" : "noticed")}");
}
