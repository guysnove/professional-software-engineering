var notes = new List<Note> { new(1, "ana", "PIN of my bike lock: 4711"), new(2, "ben", "Buy milk") };

// Ben is signed in, and simply counts up.
foreach (int id in new[] { 1, 2, 3 })
    Console.WriteLine($"/notes/{id}  careless: {Careless(id),-35} careful: {Careful(id, "ben")}");

string Careless(int id) => notes.Find(n => n.Id == id)?.Text ?? "404";
string Careful(int id, string me) => notes.Find(n => n.Id == id && n.Owner == me)?.Text ?? "404";

record Note(int Id, string Owner, string Text);
