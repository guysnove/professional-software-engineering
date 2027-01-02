namespace TaskFlow.Models;

// Book 2, chapter 28: an e-mail in the outbox. It is a row of the database, so it survives if TaskFlow stops. All times are UTC.
public class WaitingEmail
{
    public int Id { get; set; }
    public string Key { get; set; } = "";               // unique: the same e-mail cannot be put in twice
    public string Address { get; set; } = "";
    public string Subject { get; set; } = "";
    public string Body { get; set; } = "";
    public DateTime CreatedAt { get; set; }
    public int Attempts { get; set; }
    public DateTime NextTryAt { get; set; }
    public DateTime? TakenUntil { get; set; }           // somebody is sending it right now, and has time until then
    public DateTime? SentAt { get; set; }
    public DateTime? GivenUpAt { get; set; }            // tried too often: a person has to look at it
    public string? LastError { get; set; }
}
