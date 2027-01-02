var ana = new User { Id = 7, Name = "Ana", PasswordHash = "x8f2a1", IsAdmin = false };

Console.WriteLine("the class itself:    " + ToJson(ana));
Console.WriteLine("a shape for the API: " + ToJson(UserDto.From(ana)));

// Somebody sends a field that we did not expect.
var sent = new Dictionary<string, object> { ["Name"] = "Ana B.", ["IsAdmin"] = true };
var user = new User();
Fill(user, sent);
var input = new UserInput();
Fill(input, sent);
Console.WriteLine("read into the class: " + ToJson(user));
Console.WriteLine("read into an input:  " + ToJson(input));

// What a library for JSON does: it takes all properties that it finds.
static string ToJson(object o) => "{ " + string.Join(", ", o.GetType().GetProperties().Select(p => $"{p.Name}: {p.GetValue(o)}")) + " }";

static void Fill(object o, Dictionary<string, object> fields)
{
    foreach (var (name, value) in fields) o.GetType().GetProperty(name)?.SetValue(o, value);
}

class User
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string PasswordHash { get; set; } = "";
    public bool IsAdmin { get; set; }
}

record UserDto(int Id, string Name) { public static UserDto From(User u) => new(u.Id, u.Name); }
class UserInput { public string Name { get; set; } = ""; }
