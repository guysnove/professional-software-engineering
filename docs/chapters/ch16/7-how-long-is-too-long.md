---
chapter: 16
lesson: 7
needs:
  - "16.6 cancellation token"
  - "15.9 a limit for each call"
---

# How long is too long?

You are waiting for a friend in front of the cinema. At eight, you go in without him. This was a good decision, as far as *your* evening is concerned. But he is still on his way, in the rain, and will arrive at half past eight. You have stopped waiting. He has not stopped walking, because nobody told him.

## Two ways that look the same

{{code 16/Until/Program.cs 1-23}}

{{output until}}

In both cases, we go on after 0.3 seconds. But in A, the slow service has finished its work afterward, and sent an invoice for which nobody is waiting. Perhaps we have already tried again. Then there are two.

::: rule End the work
A time limit should end the **work**, and not only the waiting. Put the limit into a token, and hand the token to the work.
:::

`WaitAsync` is right if it does not matter that the work goes on.

{{sim cinema}}

## Which number?

1. **Measure:** how long does it usually take, and how long does it take on a bad day?
2. Set the limit **a little above** the bad day.
3. The inner limit is **shorter** than the outer one. If a page may take 10 seconds, a query inside it must not get 30.
4. Write it down if a limit strikes. Otherwise, nobody notices that it happens each day.

If you say nothing, `HttpClient` waits for 100 seconds. Nobody looks at an empty page for that long.

::: example Two reasons at once
An e-mail in TaskFlow is canceled if the app is being stopped **or** if it takes longer than 30 seconds:

{{code taskflow-ch16/TaskFlow.Infrastructure/Notifications/EmailWorker.cs 32-34}}

Afterward, `stoppingToken.IsCancellationRequested` tells us which of the two it was.
:::

::: why
Is a service that is slow not better than one that is down? Often, it is worse. If it is down, you know it at once, and go to plan B. If it is slow, each request hangs there, keeps its connection, and blocks those behind it. Soon, your program is slow as well, and the one that calls yours. A time limit turns “slow” into “down”, and with “down”, you can work.
:::

::: mistakes
- **A limit for each try, and none for all of them.** Three tries of 30 seconds are a minute and a half.
- **Very short limits, “to be safe”.** Then you cancel work that was almost finished, and start it again.
- **A user has a limit, too.** After a few seconds, he clicks again. Now you have two requests.
:::

## Quick check

{{ask ch16-7}}

## Explain it yourself

{{tell ch16-7}}
