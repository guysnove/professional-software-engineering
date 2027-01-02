using Microsoft.Data.Sqlite;
using TaskFlow.Data;

namespace TaskFlow.Tests.Integration;

// Book 2, chapter 30: a backup is what you get back.
[Trait("Req", "NFR-OPS-4")]
public sealed class BackupTests : IDisposable
{
    private readonly string _folder = Directory.CreateTempSubdirectory("backup-").FullName;
    private string Source => $"Data Source={Path.Combine(_folder, "live.db")};Pooling=False";

    public void Dispose() => Directory.Delete(_folder, recursive: true);

    private static object? Run(string source, string sql)
    {
        using var db = new SqliteConnection(source);
        db.Open();
        using var command = db.CreateCommand();
        command.CommandText = sql;
        return command.ExecuteScalar();
    }

    [Fact]
    public async Task WhileSomebodyIsWriting_TheCopyIsOfOneMoment()
    {
        Run(Source, "PRAGMA journal_mode=WAL; CREATE TABLE Pairs (A INT, B INT); INSERT INTO Pairs VALUES (0, 0)");
        using var stop = new CancellationTokenSource();
        var writer = Task.Run(() => { while (!stop.IsCancellationRequested) Run(Source, "BEGIN; UPDATE Pairs SET A = A + 1; UPDATE Pairs SET B = B + 1; COMMIT"); });
        await Task.Delay(50);

        for (int i = 0; i < 5; i++)
        {
            string copy = Backup.Run(Source, null, Path.Combine(_folder, "out"), new DateTime(2027, 1, 2, 3, 4, i));
            Assert.Equal(0L, Run($"Data Source={Path.Combine(copy, "taskflow.db")};Pooling=False", "SELECT A - B FROM Pairs"));
        }
        await stop.CancelAsync();
        await writer;
    }

    [Fact]
    public void TheKeysComeAlong_AndOnlyTheNewestStay()
    {
        Run(Source, "CREATE TABLE T (X INT)");
        string keys = Directory.CreateDirectory(Path.Combine(_folder, "keys")).FullName, target = Path.Combine(_folder, "out");
        File.WriteAllText(Path.Combine(keys, "key-1.xml"), "<key/>");

        string last = "";
        for (int day = 1; day <= Backup.Keep + 3; day++) last = Backup.Run(Source, keys, target, new DateTime(2027, 1, day));

        Assert.True(File.Exists(Path.Combine(last, "keys", "key-1.xml")));
        Assert.Equal(Backup.Keep, Directory.GetDirectories(target).Length);
        Assert.False(Directory.Exists(Path.Combine(target, "taskflow-20270103-000000")));
    }

    [Fact]
    public void WithoutADatabase_ThereIsAnError_AndNothingThatLooksLikeABackup()
    {
        string target = Path.Combine(_folder, "out");
        Assert.Throws<SqliteException>(() => Backup.Run($"Data Source={Path.Combine(_folder, "nothing.db")}", null, target, new DateTime(2027, 1, 1)));
        Assert.Empty(Directory.GetDirectories(target, "taskflow-????????-??????"));
    }
}
