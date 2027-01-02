var store = new List<Row>();
FromForm(store, title: "Pay rent", notes: "");                 // somebody has left the field empty
FromApi(store, title: "Call Ben", notes: "");                  // a program has sent an empty text

// Each part alone is right. And now a third part asks:
Console.WriteLine($"Tasks with notes: {store.Count(t => t.Notes != null)}");
foreach (var t in store) Console.WriteLine($"  {t.Title}: notes = {(t.Notes is null ? "null" : $"“{t.Notes}”")}");

// The form of ASP.NET Core turns an empty field into null. Its JSON reader keeps the empty text.
static void FromForm(List<Row> store, string title, string notes) => store.Add(new Row(title, notes == "" ? null : notes));
static void FromApi(List<Row> store, string title, string notes) => store.Add(new Row(title, notes));

record Row(string Title, string? Notes);
