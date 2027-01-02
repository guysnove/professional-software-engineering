using System.Globalization;

ITemperature room = new FahrenheitAdapter(new VendorSensor());
Console.WriteLine($"The sensor says {new VendorSensor().ReadF()} °F, and our program reads {room.Celsius} °C.");

// What our program expects.
interface ITemperature { double Celsius { get; } }

// The class of the vendor. We cannot change it.
class VendorSensor { public string ReadF() => "71.6"; }

// The adapter translates: a text into a number, and Fahrenheit into Celsius.
class FahrenheitAdapter(VendorSensor sensor) : ITemperature
{
    public double Celsius => Math.Round((double.Parse(sensor.ReadF(), CultureInfo.InvariantCulture) - 32) * 5 / 9, 1);
}
