using System.Net;

string name = "<script>sendAway(document.cookie)</script>";

Console.WriteLine($"careless: <h1>Hello {name}!</h1>");
Console.WriteLine($"encoded:  <h1>Hello {WebUtility.HtmlEncode(name)}!</h1>");
