using System.Diagnostics;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using TaskFlow.Data;
using TaskFlow.Measuring;
using TaskFlow.Models;
using TaskFlow.Notifications;
using TaskFlow.Settings;

namespace TaskFlow.Outbox;

// Book 2, chapter 28: sends what is waiting in the outbox. Each e-mail is sent AT LEAST once:
// if TaskFlow stops after the mail server has said yes, and before we have written it down, it is sent again. Rather twice than never.
public class OutboxSender(TaskFlowDbContext db, IEmailSender sender, IOptions<EmailOptions> options, TimeProvider time, TaskFlowNumbers numbers, ILogger<OutboxSender> logger)
{
    private DateTime Now => time.GetUtcNow().UtcDateTime;

    // Gives back how many were sent.
    public async Task<int> SendDueAsync(CancellationToken stop = default)
    {
        int sent = 0;
        DateTime now = Now;
        var due = await db.WaitingEmails.AsNoTracking().Where(e => e.SentAt == null && e.GivenUpAt == null && e.NextTryAt <= now)
                                        .OrderBy(e => e.NextTryAt).Take(50).ToListAsync(stop);
        foreach (var email in due)
        {
            if (await TakeAsync(email.Id, stop) && await SendAsync(email, stop)) sent++;
        }
        return sent;
    }

    // Two copies of TaskFlow may look at the same moment. The database lets one change after the other in, so only one of them gets a 1.
    private async Task<bool> TakeAsync(int id, CancellationToken stop)
    {
        DateTime now = Now, until = now.AddSeconds(options.Value.SecondsForOneEmail + 30);
        return await db.WaitingEmails
            .Where(e => e.Id == id && e.SentAt == null && e.GivenUpAt == null && e.NextTryAt <= now && (e.TakenUntil == null || e.TakenUntil < now))
            .ExecuteUpdateAsync(set => set.SetProperty(e => e.TakenUntil, until), stop) == 1;
    }

    private async Task<bool> SendAsync(WaitingEmail email, CancellationToken stop)
    {
        using var limit = CancellationTokenSource.CreateLinkedTokenSource(stop);
        limit.CancelAfter(TimeSpan.FromSeconds(options.Value.SecondsForOneEmail));
        long start = Stopwatch.GetTimestamp();
        string error;
        try
        {
            await sender.SendAsync(email.Address, email.Subject, email.Body, limit.Token);
            numbers.EmailTried("sent", Stopwatch.GetElapsedTime(start));
            await WriteAsync(email.Id, set => set.SetProperty(e => e.SentAt, Now).SetProperty(e => e.TakenUntil, (DateTime?)null));
            return true;
        }
        catch (OperationCanceledException) when (stop.IsCancellationRequested)
        {
            await WriteAsync(email.Id, set => set.SetProperty(e => e.TakenUntil, (DateTime?)null));       // TaskFlow stops: the next start takes it again
            throw;
        }
        catch (OperationCanceledException) { error = $"No answer within {options.Value.SecondsForOneEmail} seconds"; }
        catch (Exception e) { error = Causes(e); }

        int attempts = email.Attempts + 1;
        bool giveUp = attempts >= options.Value.Attempts;
        numbers.EmailTried(giveUp ? "given_up" : "failed", Stopwatch.GetElapsedTime(start));
        DateTime next = Now + PauseAfter(attempts, options.Value.SecondsBetweenAttempts);
        await WriteAsync(email.Id, set => set.SetProperty(e => e.Attempts, attempts).SetProperty(e => e.LastError, error).SetProperty(e => e.NextTryAt, next)
                                             .SetProperty(e => e.TakenUntil, (DateTime?)null).SetProperty(e => e.GivenUpAt, giveUp ? Now : null));
        if (giveUp) logger.LogError("E-mail {Id} was given up after {Attempts} attempts: {Reason}", email.Id, attempts, error);
        else logger.LogWarning("E-mail {Id}: attempt {Attempt} failed ({Reason}). Next one at {Next:HH:mm:ss}", email.Id, attempts, error, next);
        return false;
    }

    // “Failure sending mail.” does not help anybody. The real cause is often inside: “Connection refused”.
    private static string Causes(Exception? e)
    {
        var texts = new List<string>();
        for (; e is not null && texts.Count < 4; e = e.InnerException) if (!texts.Contains(e.Message)) texts.Add(e.Message);
        string all = string.Join(" <- ", texts);
        return all.Length <= 300 ? all : all[..300];
    }

    // 30 seconds, 1 minute, 2, 4 … and a little chance, so that not all of them come back at the same moment (chapter 16).
    private static TimeSpan PauseAfter(int attempts, double first) =>
        TimeSpan.FromSeconds(first * Math.Pow(2, attempts - 1) * (1 + Random.Shared.NextDouble() * 0.2));

    private Task<int> WriteAsync(int id, Action<Microsoft.EntityFrameworkCore.Query.UpdateSettersBuilder<WaitingEmail>> change) =>
        db.WaitingEmails.Where(e => e.Id == id).ExecuteUpdateAsync(change);                                  // no token: this must be written down
}
