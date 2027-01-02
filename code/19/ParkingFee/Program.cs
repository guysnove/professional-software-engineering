static int Fee(int minutes) => minutes <= 30 ? 0 : Math.Min((minutes + 59) / 60 * 2, 12);

Console.WriteLine(Fee(30));
