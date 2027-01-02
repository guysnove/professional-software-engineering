foreach (string name in new[] { "email", "sms", "pigeon" })
{
    try { Console.WriteLine(Senders.Create(name).Send("Sam", "Due today: Write report")); }
    catch (ArgumentException e) { Console.WriteLine($"Problem: {e.Message}"); }
}

static class Senders
{
    // The only place that knows the classes.
    public static ISender Create(string name) => name switch
    {
        "email" => new EmailSender(),
        "sms" => new SmsSender(maxLength: 20),
        _ => throw new ArgumentException($"There is no sender with the name '{name}'."),
    };
}

interface ISender { string Send(string to, string text); }

class EmailSender : ISender
{
    public string Send(string to, string text) => $"E-mail to {to}: {text}";
}

class SmsSender(int maxLength) : ISender
{
    public string Send(string to, string text) => $"SMS to {to}: {(text.Length > maxLength ? text[..maxLength] + "…" : text)}";
}
