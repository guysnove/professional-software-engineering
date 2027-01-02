---
chapter: 27
lesson: 10
needs:
  - "27.2 what ties you to one copy"
  - "25.8 compose"
---

# TaskFlow twice

What would happen if we simply started two? Do not guess. Try it out! With containers, it takes one file: a second `app`, and a proxy that hands out the requests in turn. Both share the same volume with the database.

## What works

Ana registers, signs in, and opens the list four times. We have written the address of the copy into the answer:

```text
200  172.31.25.2
200  172.31.25.3
200  172.31.25.2
200  172.31.25.3
```

In turn, and she stays signed in. The keys are in the common volume (25.7). Good. Without them, she would have to sign in again with each second click.

## What does not

**The menu.** Ana adds a task that is due today. Copy 1 has made the change, and knows it. What does the other one say?

| | Copy 1 | Copy 2 |
|---|---|---|
| Right after it | 1 due in the next 2 days | nothing |
| 31 seconds later | 1 due in the next 2 days | 1 due in the next 2 days |

With each click, the number in the menu would jump back and forth. Our note, which was right in the last lesson, is now wrong for up to 30 seconds. The class has not changed. The **world** around it has.

**The limit.** The API allows 20 requests in 10 seconds. We sent 25:

| | Answered | Refused |
|---|---|---|
| To one copy | 20 | 5 |
| To both, through the proxy | **25** | **0** |

Each copy counts for itself. So the limit has doubled. And with ten copies, it would be 200. A protection has become weaker, and no test has turned red, no error has been written. The same holds for signing in: ten tries a minute and not five.

{{sim twocopies27}}

## And more

- The **e-mails** that are waiting are in the memory of one copy. If it is replaced, they are gone.
- The **reminders** are looked for by both. That Ana does not get two messages is only thanks to a rule in the database (14.3). It was not meant for this, and it saves us here.
- **SQLite** works only because both copies are on the same computer.

::: rule Two copies are another program
What was right with one copy can be wrong with two, **without a single changed line**. Try it out before you rely on it.
:::

## Our decision

All of this can be solved: a database server, Redis for counters and notes, a queue that does not forget. That would be some weeks of work, and three more programs to look after. And for what? We need five pages a second. **One** copy manages 200.

So we stay with one. And we write down why, what does not work with two, and **when** we will look at it again: as soon as we need more than 60 lists in a second, or if TaskFlow may no longer stand still for a minute.

::: example Saying no is also engineering
In `docs/decisions/0003-one-copy.md`, there is half a page. It took an afternoon, including the experiment. If somebody says in a year, “Let us quickly start a second one”, he finds the list of what will break. That is worth more than half-finished code for a case that may never come.
:::

::: why
Why was it worth trying it out at all, if the answer was no? Because “it will probably be difficult” is not a reason. Now we have a list with six entries, and two of them (the limit, the reminders) we had not thought of before. An experiment that ends with “no” has cost an afternoon. The same insight after the first real overload would cost a week, with angry users.
:::

::: mistakes
- **“It is running in the cloud, so it is scalable.”**
- **Starting a second copy in an emergency**, without ever having tried it out.
- **Forgetting the jobs in the background.**
:::

## Quick check

{{ask ch27-10}}

## Explain it yourself

{{tell ch27-10}}
