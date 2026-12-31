static string Greeting(string name, int hour)
{
    string part = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
    return $"Good {part}, {name}!";
}

Console.WriteLine(Greeting("Ana", 9));
