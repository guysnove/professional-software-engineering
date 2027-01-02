// The rule: one reminder a day, but not on weekends.
foreach (string day in new[] { "2026-11-20", "2026-11-21", "2026-11-23" })
{
    var mail = new FakeMail();
    var reminder = new Reminder(mail, new StoppedClock(DateTimeOffset.Parse(day + "T09:00:00Z")));
    reminder.SendDaily("ana@example.com");
    Console.WriteLine($"{DateOnly.Parse(day):dddd}: {mail.Sent.Count} sent");
}

// It creates its helpers itself. Nobody can see that from outside, and nobody can exchange them.
class WeldedReminder
{
    private readonly RealMail _mail = new();

    public void SendDaily(string address)
    {
        if (DateTime.Now.DayOfWeek is DayOfWeek.Saturday or DayOfWeek.Sunday) return;
        _mail.Send(address, "Your tasks for today");
    }
}

// It asks for its helpers.
class Reminder(IMail mail, TimeProvider clock)
{
    public void SendDaily(string address)
    {
        if (clock.GetUtcNow().DayOfWeek is DayOfWeek.Saturday or DayOfWeek.Sunday) return;
        mail.Send(address, "Your tasks for today");
    }
}

interface IMail { void Send(string address, string text); }
class RealMail : IMail { public void Send(string address, string text) => throw new IOException("There is no mail server here."); }
class FakeMail : IMail { public List<string> Sent { get; } = []; public void Send(string address, string text) => Sent.Add(address); }
class StoppedClock(DateTimeOffset now) : TimeProvider { public override DateTimeOffset GetUtcNow() => now; }
