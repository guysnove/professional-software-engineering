int now = 0, failures = 0, openUntil = 0;
bool mailServerWorks = false;

foreach (int second in new[] { 0, 1, 2, 3, 10, 35, 36 })
{
    now = second;
    if (second == 35) mailServerWorks = true;
    Console.WriteLine($"second {now,2}: {Call()}");
}

string Call()
{
    if (now < openUntil) return "not even tried, the fuse is out";
    if (mailServerWorks) { failures = 0; return "ok"; }
    failures++;
    if (failures >= 3) openUntil = now + 30;                        // three in a row: take out the fuse for 30 seconds
    return "waited 5 seconds, no answer";
}
