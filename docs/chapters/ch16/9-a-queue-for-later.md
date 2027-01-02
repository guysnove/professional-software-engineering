---
chapter: 16
lesson: 9
needs:
  - "16.5 each task has an owner"
  - "3.6 a queue"
---

# A queue for later

At the dry cleaner’s, nobody waits at the counter while the jacket is being cleaned. You hand it in, get a ticket, and go. In the back, somebody takes one piece after the other. If one of them has a stain that does not come out, he puts a note on it and takes the next one. And in the evening, he knows exactly what is still hanging there.

## A worker with a queue

{{code 16/Worker/Program.cs 14-36}}

{{output worker}}

- The **channel** is a queue that is made for several threads. Many may put something in.
- **One** worker takes things out. While the queue is empty, it waits without a thread.
- One broken photo does not stop it: `try` stands *inside* the loop.
- When the app stops, it says honestly what is left.

(Channels do not exist in the small C# of this page. Please run this program on your own computer.)

::: rule Five questions for each job in the background
1. **Who owns it?** Somebody waits for it and writes down its mistakes.
2. **What if one thing fails?** The next one gets its turn.
3. **What if one hangs?** A time limit that ends the work.
4. **What if the app stops?** A token, and a line in the log.
5. **What is lost in a crash?** Is this all right?
:::

{{sim cleaner}}

## How safe does it have to be?

| Where the work waits | After a crash | Good for |
|---|---|---|
| In memory (a channel) | Gone | Small pictures, reminders by e-mail |
| In a table of your database | Still there | Invoices, orders |
| In a service for messages | Still there, and other programs can take it too | Several programs (Chapter 28) |

::: example In .NET
Inherit from `BackgroundService` and write `ExecuteAsync(CancellationToken stoppingToken)`. ASP.NET Core starts it with the app, and cancels the token when the app stops.

But be careful: if an exception gets out of this method, .NET stops **the whole app**, and this on purpose. A job that has died silently would be worse.
:::

::: why
Why does the queue need an upper limit? If more comes in than goes out for hours, a queue without a limit eats all the memory, and the app dies. And everything in the queue is gone. With a limit, you have to decide: refuse, wait, or throw away something old. This is unpleasant, and better than having no choice.
:::

::: mistakes
- **`Task.Run` in a request** and go. Nobody owns it (16.5).
- **`try` around the whole loop.** The first broken photo ends it, and all others wait forever.
- **Holding on to the database context.** A job lives long. So open a new scope for each round (13.5).
:::

## Quick check

{{ask ch16-9}}

## Explain it yourself

{{tell ch16-9}}
