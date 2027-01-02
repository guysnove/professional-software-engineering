// A tiny web API without the web: a method and an address go in, a number and a body come out.
var api = new LibraryApi();
foreach (string request in new[] { "GET /books/1", "GET /books/99", "POST /books Emma", "POST /books ", "DELETE /books/1", "DELETE /books/1", "GET /horses" })
{
    var (status, body) = api.Handle(request);
    Console.WriteLine($"{request,-17} {status} {body}");
}

class LibraryApi
{
    private readonly Dictionary<int, string> _books = new() { [1] = "Clean Code" };
    private int _last = 1;

    public (int Status, string Body) Handle(string request)
    {
        string[] parts = request.Split(' ', 3);
        string method = parts[0], path = parts[1], body = parts.Length > 2 ? parts[2] : "";

        if (path == "/books" && method == "POST")
        {
            if (body == "") return (400, "A book needs a title.");        // your mistake: correct it
            _books[++_last] = body;
            return (201, $"/books/{_last}");                              // created, and here it is
        }
        if (path.StartsWith("/books/") && int.TryParse(path[7..], out int id))
        {
            if (method == "GET") return _books.TryGetValue(id, out string? title) ? (200, title) : (404, "");
            if (method == "DELETE") return _books.Remove(id) ? (204, "") : (404, "");
        }
        return (404, "");
    }
}
