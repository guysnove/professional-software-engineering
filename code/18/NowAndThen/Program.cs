Console.WriteLine("How often is a whole run red, although nothing is broken?");
foreach (int tests in new[] { 10, 100, 1000 })
    Console.WriteLine($"{tests,5} tests, each one wrong in 1 of 1,000 runs: {100 * RedRun(tests, 0.001):0}%");

static double RedRun(int tests, double wrong) => 1 - Math.Pow(1 - wrong, tests);
