---
chapter: 16
lesson: 6
needs:
  - "16.3 await"
---

# Please stop

Somebody is painting your fence. You call: “Stop, we are going to tear it down!” A good painter finishes the stroke, closes the can and washes the brush. He does not drop everything in the middle. But he can stop only if he **hears** you.

## A token that says “enough”

::: rule Cancellation token
A `CancellationToken` carries a message from above to below: “Nobody needs this any more.” The work is not killed. It **looks** at the token, and stops at a place where stopping is safe.
:::

{{code 16/Stop/Program.cs 1-29}}

{{output stop}}

1. The **source** can cancel. Here, it does so after 1.1 seconds.
2. The **token** is handed down, to each method that waits.
3. `Task.Delay` notices it in the middle of waiting, and throws an `OperationCanceledException`.
4. `finally` runs in any case: close files, give back locks, note how far we came.

{{sim painter}}

## Who wants us to stop?

| Reason | Where the token comes from |
|---|---|
| The visitor has closed the page | Add a parameter `CancellationToken cancel` to the action. ASP.NET Core fills it |
| The app is being stopped | `stoppingToken` in a background job |
| It takes too long | A source with a time limit (next lesson) |

::: example A search that nobody waits for
Somebody types “rep”, then “repo”, then “report”. The browser sends three searches and throws away the first two answers. Without a token, the database searches three times. Since this chapter, the list in the API of TaskFlow takes the token, and Entity Framework hands it on to the database.
:::

::: why
Why is a cancellation an exception, if it is no error? Because it has to get out of all methods, from the very bottom to the top, and an exception does just this. Only treat it differently: do not log it as an error, and do not try again. Somebody *wanted* it.
:::

::: mistakes
- **Taking the token, and not handing it on.** At the first method without it, nobody hears any more.
- **`catch (Exception)` in a loop** that also swallows the cancellation. Then the job cannot be stopped. Write `when (e is not OperationCanceledException)`.
- **Stopping in the middle of a pair:** money has left one account, and has not arrived in the other. Inside a unit (14.9), go on or undo all.
:::

## Quick check

{{ask ch16-6}}

## Explain it yourself

{{tell ch16-6}}
