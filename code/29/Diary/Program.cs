List<Entry> log = [];
Log("Order {OrderId} refused: {Reason}, total {Total}", 1041, "card expired", 12.50m);
Log("Order {OrderId} placed, total {Total}", 1042, 99.00m);
Log("Order {OrderId} refused: {Reason}, total {Total}", 1043, "card expired", 80.00m);
Log("Order {OrderId} refused: {Reason}, total {Total}", 1044, "not enough money", 240.00m);

Console.WriteLine("For people:");
foreach (var entry in log) Console.WriteLine("  " + entry.Text);

Console.WriteLine("Which refused orders were over 50?");
foreach (var entry in log.Where(e => e.Template.Contains("refused") && (decimal)e.Fields["Total"] > 50))
    Console.WriteLine($"  {entry.Fields["OrderId"]}, because: {entry.Fields["Reason"]}");

// Fills the gaps of the template, and ALSO keeps each value under its name.
void Log(string template, params object[] values)
{
    string text = template;
    var fields = new Dictionary<string, object>();
    foreach (object value in values)
    {
        int from = text.IndexOf('{'), to = text.IndexOf('}');
        fields[text[(from + 1)..to]] = value;
        text = text[..from] + value + text[(to + 1)..];
    }
    log.Add(new Entry(template, text, fields));
}

record Entry(string Template, string Text, Dictionary<string, object> Fields);
