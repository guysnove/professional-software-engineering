// Ten lamps. Two people sell at the same time: first both read, then both write.
var shop = new Shop();
var (a, _) = shop.Read();
var (b, _) = shop.Read();
shop.Write(a - 3);
shop.Write(b - 4);
Console.WriteLine($"without protection: {shop.Read().Stock}   (sold 3 and 4)");

shop = new Shop();
var first = shop.Read();
var second = shop.Read();
Console.WriteLine($"with a version:     {shop.WriteIf(first.Stock - 3, first.Version)}, then {shop.WriteIf(second.Stock - 4, second.Version)}, stock {shop.Read().Stock}");

shop = new Shop();
shop.Take(3);
shop.Take(4);
Console.WriteLine($"in one statement:   {shop.Read().Stock}");

class Shop
{
    private int _stock = 10, _version = 1;

    public (int Stock, int Version) Read() => (_stock, _version);
    public void Write(int stock) => _stock = stock;

    // UPDATE ... SET Stock = @new, Version = Version + 1 WHERE Version = @read
    public bool WriteIf(int stock, int versionRead)
    {
        if (_version != versionRead) return false;
        (_stock, _version) = (stock, _version + 1);
        return true;
    }

    // UPDATE ... SET Stock = Stock - @n
    public void Take(int n) => _stock -= n;
}
