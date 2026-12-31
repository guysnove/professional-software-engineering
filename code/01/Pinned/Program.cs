// The pricing part of BrightCart, copied without any repair.
static string Price(string tier, string items)
{
    double sub = 0;
    foreach (var it in items.Split(';'))
    {
        var p = it.Split(':');
        sub = sub + double.Parse(p[1]) * int.Parse(p[2]);
    }
    double disc = 0;
    if (tier == "VIP") disc = sub * 0.1;
    if (sub > 100) disc = disc + sub * 0.1;
    double ship = 4.99;
    if (sub > 50) ship = 0;
    var text = sub - disc > 60 ? "FREE" : ship.ToString();
    return (sub - disc + ship) + ", shipping " + text;
}

// Today's orders: id, tier, items.
string[][] orders =
[
    ["1001", "VIP", "BOOK:12.99:2;MUG:8.50:1"],
    ["1002", "Regular", "LAMP:45.00:1"],
    ["1003", "VIP", "CHAIR:89.90:1;CUSHION:15.00:2"],
    ["1004", "Regular", "PEN:1.20:10;NOTEBOOK:3.40:5"],
    ["1005", "Regular", "DESK:149.00:one"],
    ["1006", "Regular", "BAG:55.00:1"],
];

// What the program gave us today, right or wrong.
string[] saved =
[
    "36.022000000000006, shipping 4.99",
    "49.99, shipping 4.99",
    "95.92, shipping FREE",
    "33.99, shipping 4.99",
    "error: FormatException",
    "55, shipping 0",
];

int different = 0;
for (int i = 0; i < orders.Length; i++)
{
    string now;
    try { now = Price(orders[i][1], orders[i][2]); }
    catch (Exception e) { now = "error: " + e.GetType().Name; }

    if (now == saved[i]) continue;
    different++;
    Console.WriteLine($"Order {orders[i][0]} changed.");
    Console.WriteLine($"  before: {saved[i]}");
    Console.WriteLine($"  now:    {now}");
}

Console.WriteLine(different == 0
    ? "Nothing changed. All 6 orders give the same result as before."
    : $"{different} of 6 orders changed. Did you mean to do that?");
