using System.Globalization;
using Microsoft.Data.Sqlite;

namespace TaskFlow.Data;

// Book 2, chapter 30: a copy of everything that cannot be built again: the database, and the keys for the sign-in.
//   dotnet TaskFlow.dll --backup /another/disk        while TaskFlow is running
public static class Backup
{
    public const int Keep = 14;

    public static string Run(string connectionString, string? keysPath, string target, DateTime now)
    {
        string name = "taskflow-" + now.ToString("yyyyMMdd-HHmmss", CultureInfo.InvariantCulture), folder = Path.Combine(target, name), unfinished = folder + ".unfinished";
        Directory.CreateDirectory(unfinished);
        string file = Path.Combine(unfinished, "taskflow.db");

        // Not File.Copy: somebody may be writing at this moment. SQLite itself makes a copy of ONE moment.
        using (var db = new SqliteConnection(new SqliteConnectionStringBuilder(connectionString) { Mode = SqliteOpenMode.ReadWrite, Pooling = false }.ToString()))
        {
            db.Open();
            using var copy = db.CreateCommand();
            copy.CommandText = "VACUUM INTO $file";
            copy.Parameters.AddWithValue("$file", file);
            copy.ExecuteNonQuery();
        }
        if (Check(file) is var result and not "ok") throw new InvalidDataException($"The copy is damaged: {result}");

        if (keysPath is { Length: > 0 } && Directory.Exists(keysPath))
        {
            Directory.CreateDirectory(Path.Combine(unfinished, "keys"));
            foreach (string key in Directory.EnumerateFiles(keysPath)) File.Copy(key, Path.Combine(unfinished, "keys", Path.GetFileName(key)));
        }

        Directory.Move(unfinished, folder);                        // only now does it have its real name. Half a backup never looks like a whole one
        foreach (string old in Directory.EnumerateDirectories(target, "taskflow-????????-??????").OrderDescending().Skip(Keep)) Directory.Delete(old, recursive: true);
        return folder;
    }

    private static string? Check(string file)
    {
        using var db = new SqliteConnection($"Data Source={file};Mode=ReadOnly;Pooling=False");
        db.Open();
        using var ask = db.CreateCommand();
        ask.CommandText = "PRAGMA integrity_check";
        return ask.ExecuteScalar() as string;
    }
}
