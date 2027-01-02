using System.ComponentModel.DataAnnotations;

namespace TaskFlow.Settings;

// The section "Email" of the settings. Checked when the app starts (book 2, chapter 10).
public class EmailOptions
{
    public const string Section = "Email";

    [Required, EmailAddress]
    public string From { get; set; } = "taskflow@example.com";

    [Required, Url]
    public string SiteUrl { get; set; } = "https://localhost:7001";     // for the links in the e-mails

    public string? Server { get; set; }              // the mail server, or
    public string? PickupFolder { get; set; }        // a folder that gets the e-mails as files

    [Range(1, 65535)]
    public int Port { get; set; } = 587;

    // Book 2, chapter 28: eight tries with pauses of 30 seconds, 1 minute, 2, 4 … 32 bear a failure of about an hour.
    [Range(1, 12)]
    public int Attempts { get; set; } = 8;

    [Range(0.1, 3600)]
    public double SecondsBetweenAttempts { get; set; } = 30;

    // How often we look into the outbox.
    [Range(0.05, 3600)]
    public double SecondsBetweenLooks { get; set; } = 5;

    // For a mail server that wants to know who is sending (book 2, chapter 20). Never write the password into a file of this project!
    // On your computer:  dotnet user-secrets set "Email:Password" "..."     On a server: the variable Email__Password
    public string? UserName { get; set; }
    public string? Password { get; set; }

    // For one try. Then the next e-mail gets its turn (book 2, chapter 16).
    [Range(1, 600)]
    public double SecondsForOneEmail { get; set; } = 30;

    // Without a server and a folder, TaskFlow sends no e-mails and does not offer them.
    public bool IsReady => Server is not null || PickupFolder is not null;
}
