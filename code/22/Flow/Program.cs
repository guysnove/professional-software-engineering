// Each card: on which day somebody began, and on which day it was finished.
var cards = new (string Title, int Begun, int Done)[]
{
    ("Login", 1, 3), ("Search", 1, 6), ("Export", 2, 2), ("Logo", 3, 9), ("Print", 4, 6),
    ("Filter", 6, 7), ("Help", 7, 14), ("Import", 8, 10), ("Colors", 10, 12), ("Totals", 11, 15),
};
int days = cards.Max(c => c.Done);

var took = cards.Select(c => c.Done - c.Begun + 1).Order().ToArray();
Console.WriteLine($"Half of the cards took up to {took[took.Length / 2 - 1]} days, and the longest one {took[^1]}.");

double atOnce = Enumerable.Range(1, days).Average(d => cards.Count(c => c.Begun <= d && d <= c.Done));
double perDay = (double)cards.Length / days;
Console.WriteLine($"On average, {atOnce:0.00} cards were in progress, and {perDay:0.00} were finished each day.");
Console.WriteLine($"{atOnce:0.00} / {perDay:0.00} = {atOnce / perDay:0.0} days. And measured: {took.Average():0.0} days for a card.");
