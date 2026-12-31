var phone = new Phone();
INotifier notifier = new QuietAtNight(phone, 23);
notifier.Send("hello");
Console.WriteLine(phone.Messages.Count);

interface INotifier { void Send(string text); }

class Phone : INotifier
{
    public List<string> Messages { get; } = new();
    public void Send(string text) => Messages.Add(text);
}

class QuietAtNight(INotifier inner, int hour) : INotifier
{
    public void Send(string text)
    {
        if (hour is >= 7 and < 22) inner.Send(text);
    }
}
