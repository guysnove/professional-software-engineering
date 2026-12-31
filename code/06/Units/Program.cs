double[] burns = [0.5, 0.8, 0.4];                          // what the engines did, in pound-force seconds

double wrong = 0;
foreach (double b in burns) wrong += b;                    // read as if it were newton-seconds
Console.WriteLine($"only numbers: {wrong:F2} newton-seconds");

var right = new Impulse(0);
foreach (double b in burns) right += Impulse.FromPoundForce(b);
Console.WriteLine($"with a type:  {right.NewtonSeconds:F2} newton-seconds");

// The only way to make one is to say the unit.
record struct Impulse(double NewtonSeconds)
{
    public static Impulse FromPoundForce(double value) => new(value * 4.448);
    public static Impulse operator +(Impulse a, Impulse b) => new(a.NewtonSeconds + b.NewtonSeconds);
}
