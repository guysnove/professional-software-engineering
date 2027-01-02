static string Encode(string text) =>
    text.Replace("&", "&amp;").Replace("<", "&lt;").Replace(">", "&gt;").Replace("\"", "&quot;").Replace("'", "&#39;");

Console.WriteLine(Encode("<b>Tom & Jerry</b>"));
