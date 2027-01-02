#:package Microsoft.Data.Sqlite@10.0.16
// Gives one user many invented tasks, the same ones each time, so that two measurements can be compared (book 2, chapter 26).
//   dotnet run tools/seed.cs DATABASE E-MAIL NUMBER        It DELETES the tasks that this user has. Never use it with a real database!
using System.Globalization;
using Microsoft.Data.Sqlite;

if (args.Length != 3) { Console.WriteLine("Say: seed.cs DATABASE E-MAIL NUMBER"); return 1; }
int count = int.Parse(args[2], CultureInfo.InvariantCulture);
using var db = new SqliteConnection($"Data Source={args[0]};Mode=ReadWrite");
db.Open();
using var transaction = db.BeginTransaction();
if (Ask("SELECT Id FROM Users WHERE Email = $e", ("$e", args[1])) is not long user) { Console.WriteLine($"There is no user {args[1]}. Register first."); return 1; }
Ask("DELETE FROM Tasks WHERE UserId = $u", ("$u", user));

var random = new Random(7);                                              // a fixed beginning: the same tasks each time
string[] levels = ["High", "Medium", "Low"];
string[] verbs = ["Call", "Check", "Write", "Order", "Plan", "Repair"], things = ["the offer", "the invoice", "the meeting", "the archive", "the printer", "the report"];
for (int i = 1; i <= count; i++)
{
    string? due = random.Next(4) == 0 ? null : DateTime.Today.AddDays(random.Next(-60, 120)).ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
    long task = (long)Ask("INSERT INTO Tasks (Title, Priority, Due, Done, UserId, Version) VALUES ($t, $p, $d, $f, $u, 0) RETURNING Id",
        ("$t", $"{verbs[random.Next(6)]} {things[random.Next(6)]} {i}"), ("$p", levels[random.Next(3)]),
        ("$d", due ?? (object)DBNull.Value), ("$f", random.Next(3) == 0), ("$u", user))!;
    for (int s = 1; s <= 3; s++) Ask("INSERT INTO Steps (TaskItemId, Text, Done, Position) VALUES ($i, $t, $f, $s)", ("$i", task), ("$t", $"Step {s}"), ("$f", random.Next(2) == 0), ("$s", s));
}
transaction.Commit();
Console.WriteLine($"{args[1]} has {count} tasks now");
return 0;

object? Ask(string sql, params (string Name, object Value)[] values)
{
    using var command = new SqliteCommand(sql, db, transaction);
    foreach (var (name, value) in values) command.Parameters.AddWithValue(name, value);
    return command.ExecuteScalar();
}
