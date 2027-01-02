namespace TaskFlow.Models;

// Book 2, chapter 15: what we have answered to a request with an Idempotency-Key. If it comes again, we say the same.
public class SavedAnswer
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string Key { get; set; } = "";
    public string Fingerprint { get; set; } = "";       // of the request: the same key must mean the same request
    public string Location { get; set; } = "";
    public string Body { get; set; } = "";
    public DateTimeOffset CreatedAt { get; set; }
}
