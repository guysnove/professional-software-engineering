static string Level(string chosen, int? dueIn, bool done)
{
    if (done || dueIn is null || dueIn > 1) return chosen;
    if (dueIn < 0 || chosen != "Low") return "High";
    return "Medium";
}

Console.WriteLine(Level("Low", 0, false));
