var oven = new OvenAdapter(new OldOven());
oven.SetCelsius(180);
Console.WriteLine(oven.Log);

interface IOven { void SetCelsius(int degrees); }

class OldOven { public string Turn(string knob) => "knob at " + knob; }

class OvenAdapter(OldOven oven) : IOven
{
    public string Log { get; private set; } = "";
    public void SetCelsius(int degrees) => Log = oven.Turn((degrees * 9 / 5 + 32) + "F");
}
