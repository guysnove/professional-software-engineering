---
chapter: 30
lesson: 6
needs:
  - "26.4 a fair race"
---

# Three times slower?

On a winter morning, you start your car. It coughs, the windows are icy, and the heating blows cold air. “This car has become much worse since summer!” After ten minutes of driving, everything is as it always was.

## A bad surprise

For the review, we measured the speed again. The list of tasks, 2,000 tasks, 5 users, exactly as in Chapter 26. Back then: 141 lists in a second. Today: **59**.

Four chapters with a queue, an outbox and counters. Of course! Something in there must be slow. Shall we look for it?

::: rule First compare like with like
Before you look for the cause, measure **again**. And measure the **old** version as well, today, on the same computer. If it is slow, too, it is not the code.
:::

We simply measured four times in a row, without changing anything:

| Run | Lists in a second | 95 of 100 within |
|---|---|---|
| 1 | 59 | 138 ms |
| 2 | 115 | 79 ms |
| 3 | 186 | 49 ms |
| 4 | 177 | 50 ms |

The same program, the same data, one minute apart. Nothing was slower. In Chapter 26, the list had been measured **last**, after five other measurements. Today, it came first.

{{sim cold30}}

## Cold and warm

When .NET runs a method for the first time, it translates it quickly, and not very thoroughly. So the program starts soon. If a method is used often, it is translated again in the background, this time with much effort. In addition, connections are opened, and pages of the database are fetched into memory. All of this takes a while. Until then, the program is **cold**.

Our tool had warmed up for 3 seconds. That was too little. Now the instructions say: run it three times, and throw the first two away.

## It matters for people, too

After each delivery, TaskFlow is cold. Whoever comes first waits longer. So large services warm up a new version before they send people there. For us, something simpler is enough: we do not deliver at 9 o’clock on a Monday.

::: example Good news needs checking, too
Have you noticed it? 186 is **more** than the 141 from Chapter 26. Has TaskFlow become faster? We could write it into the report. It would sound wonderful! But it was another day, on a rented computer, which we share with others. So we do not know. An honest report says: “About as fast as before.” Whoever only checks the bad surprises paints a picture that is too beautiful.
:::

::: why
Why not simply take the best of the four values? Or the average? The average contains the cold runs, which will not come again in the next hours. The best one is perhaps luck. What you want is: how does it run when it has settled down? So you throw away the beginning, until two runs in a row are close to each other, and then take the average of the rest. In the practice, you write this as a small program.
:::

::: mistakes
- **Looking for the cause at once**, before it is clear that there is one.
- **Measuring one version cold, and the other one warm.**
- **Only measuring again if you do not like the result.**
:::

## Quick check

{{ask ch30-6}}

## Explain it yourself

{{tell ch30-6}}
