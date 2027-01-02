// Newest first, two on each page. Between page 1 and page 2, somebody adds a book.
List<int> books = [9, 8, 7, 6, 5, 4];

var first = books.Take(2).ToList();
books.Insert(0, 10);                                            // a new book
var byNumber = books.Skip(2).Take(2).ToList();                  // “page 2”
var byLast = books.Where(b => b < first[^1]).Take(2).ToList();  // “two after number 8”

Console.WriteLine($"page 1:            {string.Join(", ", first)}");
Console.WriteLine($"page 2, counted:   {string.Join(", ", byNumber)}");
Console.WriteLine($"after the last:    {string.Join(", ", byLast)}");
