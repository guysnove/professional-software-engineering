// One table: the address stands in each order.
List<FlatOrder> flat = [new(1, "Ana", "old@example.com", "Pen"), new(2, "Ben", "ben@example.com", "Ink"), new(3, "Ana", "old@example.com", "Paper")];
flat[0] = flat[0] with { Email = "new@example.com" };                     // Ana has moved. Somebody changes order 1
Console.WriteLine($"one table:  {string.Join(" and ", flat.Where(o => o.Customer == "Ana").Select(o => o.Email).Distinct())}");

// Two tables: the address stands once, and an order points at its customer.
var customers = new Dictionary<int, Customer> { [7] = new("Ana", "old@example.com"), [8] = new("Ben", "ben@example.com") };
List<Order> orders = [new(1, 7, "Pen"), new(2, 8, "Ink"), new(3, 7, "Paper")];
customers[7] = customers[7] with { Email = "new@example.com" };
Console.WriteLine($"two tables: {string.Join(" and ", orders.Where(o => o.CustomerId == 7).Select(o => customers[o.CustomerId].Email).Distinct())}");

record FlatOrder(int Id, string Customer, string Email, string Product);
record Customer(string Name, string Email);
record Order(int Id, int CustomerId, string Product);
