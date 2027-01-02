var book = new Book(5, "The Pragmatic Programmer", ["David Thomas", "Andrew Hunt"]);

Console.WriteLine($"/v1/books/5  {BookV1.From(book)}");
var two = BookV2.From(book);
Console.WriteLine($"/v2/books/5  BookV2 {{ Id = {two.Id}, Title = {two.Title}, Authors = [{string.Join(" | ", two.Authors)}] }}");

record Book(int Id, string Title, string[] Authors);          // what we store

record BookV1(int Id, string Title, string Author)            // promised three years ago: one text
{
    public static BookV1 From(Book b) => new(b.Id, b.Title, string.Join(", ", b.Authors));
}

record BookV2(int Id, string Title, string[] Authors)         // promised last month: a list
{
    public static BookV2 From(Book b) => new(b.Id, b.Title, b.Authors);
}
