var bell = new FakeBell();
new FreezerWatch(bell).Check(-12);
new FreezerWatch(bell).Check(-20);
Console.WriteLine($"{bell.Rings} ring: {bell.Last}");

interface IBell { void Ring(string why); }

class FreezerWatch(IBell bell)
{
    public void Check(int degrees)
    {
        if (degrees > -15) bell.Ring($"The freezer has {degrees} degrees.");
    }
}

class FakeBell : IBell
{
    public int Rings { get; private set; }
    public string Last { get; private set; } = "";
    public void Ring(string why) { Rings++; Last = why; }
}
