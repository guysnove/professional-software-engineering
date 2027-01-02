var shaky = new Shaky(failures: 2);
Console.WriteLine($"{new Retrying(shaky, 3).Send("Hello")}, calls: {shaky.Calls}");

interface ISender { string Send(string text); }

class Shaky(int failures) : ISender
{
    public int Calls { get; private set; }
    public string Send(string text) => ++Calls <= failures ? throw new IOException("no answer") : "sent: " + text;
}

class Retrying(ISender inner, int attempts) : ISender
{
    public string Send(string text)
    {
        for (int i = 1; ; i++)
        {
            try { return inner.Send(text); }
            catch (IOException) when (i < attempts) { }
        }
    }
}
