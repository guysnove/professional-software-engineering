using System.Runtime.CompilerServices;
using System.Text.RegularExpressions;

namespace TaskFlow.Tests.Architecture;

// Book 2, chapter 24: after a failed delivery, the old version runs again, with the NEW database.
// So a migration may add something. It may not take away what the old version still uses.
public partial class MigrationRulesTests
{
    // Taken away on purpose, after no version in use needed it any more. Write down since when.
    private static readonly string[] Allowed = [];

    [Fact]
    public void AMigration_DoesNotTakeAnythingAway()
    {
        var problems = Directory.GetFiles(Path.Combine(ThisFolder(), "..", "..", "TaskFlow.Infrastructure", "Migrations"), "*.cs")
            .Where(file => TakesAway(File.ReadAllText(file)))
            .Select(Path.GetFileNameWithoutExtension).Except(Allowed);
        Assert.Empty(problems);
    }

    [Theory]
    [InlineData("""void Up(MigrationBuilder b) { b.AddColumn<string>(name: "Color"); } void Down(MigrationBuilder b) { b.DropColumn(name: "Color"); }""", false)]
    [InlineData("""void Up(MigrationBuilder b) { b.RenameColumn(name: "Title", newName: "Name"); } void Down(MigrationBuilder b) { }""", true)]
    public void TheRule_LooksAtTheWayUp(string migration, bool takesAway) => Assert.Equal(takesAway, TakesAway(migration));

    private static bool TakesAway(string code) => Forbidden().IsMatch(code.Split("void Down(")[0]);

    [GeneratedRegex(@"\.(DropColumn|DropTable|RenameColumn|RenameTable)\b")]
    private static partial Regex Forbidden();

    private static string ThisFolder([CallerFilePath] string here = "") => Path.GetDirectoryName(here)!;
}
