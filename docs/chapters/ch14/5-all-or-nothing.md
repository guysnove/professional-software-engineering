---
chapter: 14
lesson: 5
needs:
  - "14.3 rules in the database"
---

# All or nothing

You send 30 dollars to a friend. The bank does two things: it takes 30 from your account, and it adds 30 to his. Exactly between these two steps, the power fails. Your money is gone, and he has nothing. The program did not do anything wrong. It was only half finished.

## The power fails

{{code 14/Bank/Program.cs 9-21}}

{{output bank}}

Without protection, 30 dollars have disappeared from the world. In the second version, the work is done on a copy, and only at the very end, in a single step, it becomes valid.

::: rule Transaction
A **transaction** makes one unit out of several changes: either **all** of them are saved, or **none**. Saving is called *commit*, and taking back is called *rollback*.
:::

In Entity Framework:

```csharp
await using var transaction = await db.Database.BeginTransactionAsync();
// … several changes …
await transaction.CommitAsync();
```

If the code leaves the block without a commit, because of an exception or a `return`, everything is taken back. And a single `SaveChangesAsync()` is a transaction by itself, no matter how many rows it writes.

## Four promises

They are known by the letters **ACID**:

| | The promise |
|---|---|
| A: atomic | All or nothing |
| C: consistent | At the end, all constraints hold |
| I: isolated | Others do not see your half-finished work |
| D: durable | After the commit, it survives a power failure |

How can the last one be true? The database writes into a log file first what it is *going* to do, and waits until this is really on the disk. Only then does it say “done”. After a crash, it reads the log and finishes what was committed.

{{sim power}}

::: example What does not belong inside
```csharp
await using var transaction = …;
order.Paid = true;
await mail.SendAsync(…);         // takes two seconds
await transaction.CommitAsync();
```

For two seconds, others have to wait. And if the commit fails, the mail is already on its way. You cannot take back an e-mail. First commit, and then send. Chapter 28 shows how to do this safely.
:::

::: why
Is half-finished work so likely? One power failure a year. But there are other reasons to stop in the middle: an exception in the third of five steps, a new version that is installed just now, a full disk. With thousands of changes a day, each of them will happen.
:::

::: mistakes
- **Several `SaveChangesAsync` for one thing**, without a transaction around them.
- **Catching an exception inside and going on.** Then half of the work is committed after all.
- **A transaction that lasts as long as a user looks at a form.** Nobody else can work.
:::

## Quick check

{{ask ch14-5}}

## Explain it yourself

{{tell ch14-5}}
