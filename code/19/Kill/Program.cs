static bool AllFine(Func<int, int, int> points) =>
    points(5, 1) == 9 && points(1, 5) == 0 && points(8, 0) == 10 && points(5, 0) == 10 && points(3, 2) == 4;

Console.WriteLine(AllFine((right, wrong) => Math.Clamp(right * 2 - wrong, 0, 10)));
