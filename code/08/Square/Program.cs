Console.WriteLine($"rectangle: {AreaOf5x4(new Rectangle())}");
Console.WriteLine($"square:    {AreaOf5x4(new Square())}");

static int AreaOf5x4(Rectangle r)
{
    r.Width = 5;
    r.Height = 4;
    return r.Width * r.Height;                      // 20, or not?
}

class Rectangle
{
    public virtual int Width { get; set; }
    public virtual int Height { get; set; }
}

class Square : Rectangle
{
    public override int Width { set { base.Width = value; base.Height = value; } get => base.Width; }
    public override int Height { set { base.Width = value; base.Height = value; } get => base.Height; }
}
