static double BudgetLeft(double aim, int days, double minutesDown) =>
    Math.Round(days * 24 * 60 * (100 - aim) / 100 - minutesDown, 1);

Console.WriteLine(BudgetLeft(99.5, 28, 0));
Console.WriteLine(BudgetLeft(99.9, 30, 50));
