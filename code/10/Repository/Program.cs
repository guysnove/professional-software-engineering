// A table with 1,000 rows. It counts the rows that leave it.
var table = new Table(Enumerable.Range(1, 1000).Select(i => new Row(i, $"Task {i}", Done: i % 4 == 0)).ToArray());

var general = new GeneralRepository(table);
var five = general.GetAll().Where(r => !r.Done).Take(5).ToList();
Console.WriteLine($"GetAll, then filter: {string.Join(", ", five.Select(r => r.Id))}   rows loaded: {table.Loaded}");

table.Loaded = 0;
var clear = new TaskRepository(table);
five = clear.FirstOpen(5);
Console.WriteLine($"FirstOpen(5):        {string.Join(", ", five.Select(r => r.Id))}   rows loaded: {table.Loaded}");

record Row(int Id, string Title, bool Done);

// Stands for the database: it can filter by itself, and then only few rows travel.
class Table(Row[] rows)
{
    public int Loaded { get; set; }
    public List<Row> Query(Func<Row, bool> where, int limit = int.MaxValue)
    {
        var found = rows.Where(where).Take(limit).ToList();
        Loaded += found.Count;
        return found;
    }
}

class GeneralRepository(Table table) { public IEnumerable<Row> GetAll() => table.Query(_ => true); }

class TaskRepository(Table table) { public List<Row> FirstOpen(int count) => table.Query(r => !r.Done, count); }
