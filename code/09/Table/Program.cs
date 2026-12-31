static int Days(string country)
{
    var days = new Dictionary<string, int> { ["US"] = 2, ["CA"] = 4, ["DE"] = 7, ["FR"] = 7, ["JP"] = 12 };
    return days.GetValueOrDefault(country, 20);
}

Console.WriteLine(Days("CA"));
