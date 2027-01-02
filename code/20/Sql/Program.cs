string honest = "milk";
string attack = "' OR 1=1 --";

Console.WriteLine("Pasted together:");
Console.WriteLine("  " + Pasted(honest));
Console.WriteLine("  " + Pasted(attack));

Console.WriteLine("With a parameter:");
Console.WriteLine("  " + WithParameter(honest));
Console.WriteLine("  " + WithParameter(attack));

static string Pasted(string words) =>
    $"SELECT * FROM Notes WHERE Owner = 'ana' AND Text LIKE '%{words}%'";

// The command stays the same. The value travels separately, and is only ever a value.
static string WithParameter(string words) =>
    $"SELECT * FROM Notes WHERE Owner = 'ana' AND Text LIKE @words      @words = [%{words}%]";
