// The rule “remind three days before” in two versions. Only the second one can be tested without a real mail.
var outbox = new Outbox();
var reminder = new Reminder(outbox);
reminder.Check("Write report", daysLeft: 3);
reminder.Check("Plan lunch", daysLeft: 9);
Console.WriteLine($"{outbox.Texts.Count} message: {outbox.Texts[0]}");

// Before: the rule creates the mail program itself. The arrow points from the rule to the detail.
class WeldedReminder
{
    public void Check(string title, int daysLeft)
    {
        if (daysLeft <= 3) new MailProgram("mail.example.com").Send($"{title} is due in {daysLeft} days.");
    }
}

// After: the rule says what it needs, in its own words. The details implement it.
interface IMessages { void Tell(string text); }

class Reminder(IMessages messages)
{
    public void Check(string title, int daysLeft)
    {
        if (daysLeft <= 3) messages.Tell($"{title} is due in {daysLeft} days.");
    }
}

class MailMessages(MailProgram mail) : IMessages { public void Tell(string text) => mail.Send(text); }
class Outbox : IMessages { public List<string> Texts { get; } = []; public void Tell(string text) => Texts.Add(text); }

class MailProgram(string server) { public void Send(string text) => throw new IOException($"{server} does not answer."); }
