namespace TaskFlow.Models;

// One message for one user (book 2, chapter 10).
public class Notification
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public User? User { get; set; }

    // The same news has the same key. The pair of user and key is unique in the database.
    public string Key { get; set; } = "";
    public string Text { get; set; } = "";
    public string Link { get; set; } = "";
    public DateTimeOffset CreatedAt { get; set; }
    public DateTimeOffset? ReadAt { get; set; }         // null: not read yet
}
