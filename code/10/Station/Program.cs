var station = new Station();
station.Measured += value => { if (value > 30) Console.WriteLine($"Alarm: {value}"); };
station.Measure(25);
station.Measure(33);

class Station
{
    public event Action<int>? Measured;
    public void Measure(int value) => Measured?.Invoke(value);
}
