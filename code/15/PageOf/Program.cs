var (items, next) = PageOf([1, 2, 3, 4, 5], page: 3, size: 2);
Console.WriteLine($"{string.Join(",", items)} next: {next?.ToString() ?? "none"}");

static (List<int> Items, int? Next) PageOf(List<int> all, int page, int size)
{
    if (page < 1 || size is < 1 or > 100) throw new ArgumentOutOfRangeException(nameof(page));
    var items = all.Skip((page - 1) * size).Take(size).ToList();
    return (items, page * size < all.Count ? page + 1 : null);
}
