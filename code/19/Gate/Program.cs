static bool Passes(int ran, int all, int floor) => all == 0 || 100L * ran >= (long)floor * all;

Console.WriteLine(Passes(75, 100, 75));
