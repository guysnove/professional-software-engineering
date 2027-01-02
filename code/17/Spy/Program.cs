var spy = new SpyMail();
new Reminder(spy).Run(["ana@example.com", "", "ben@example.com"]);
Console.WriteLine(spy.Sent.Count);

interface IMail { void Send(string to, string text); }

class SpyMail : IMail
{
    public List<string> Sent { get; } = [];
    public void Send(string to, string text) => Sent.Add(to);
}

class Reminder(IMail mail)
{
    public void Run(string[] addresses)
    {
        foreach (string address in addresses)
            if (address != "") mail.Send(address, "Your book is due tomorrow.");
    }
}
