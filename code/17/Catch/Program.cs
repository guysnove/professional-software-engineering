static bool AllFine(Func<int, decimal, decimal> price) =>
    price(1, 10m) == 10m && price(9, 10m) == 90m && price(10, 10m) == 90m && price(20, 10m) == 180m && price(0, 10m) == 0m;

Console.WriteLine(AllFine((count, each) => count * each * (count >= 10 ? 0.9m : 1m)));
