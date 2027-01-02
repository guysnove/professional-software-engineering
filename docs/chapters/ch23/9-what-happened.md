---
chapter: 23
lesson: 9
needs:
  - "16.1 errors"
  - "22.9 facts, and no guilty person"
---

# What happened?

A train passes a red signal. Nobody is hurt. You can write in the report: “The driver did not pay attention.” He is dismissed, and all is well. Until the next driver comes along the same curve in the evening sun and does not see the same signal. Or you write: “In the evening, the sun shines directly onto it.” Then somebody puts a roof over it.

## Two kinds of reports

| “Who was it?” | “How could it happen?” |
|---|---|
| Sam has put in the wrong setting | A setting reached the server, and nothing had tried it out before |
| He should be more careful | The same mistake cannot happen a second time |
| Next time, Sam says nothing | Next time, Sam calls at once |

::: rule Without a guilty person
Write about **what made the mistake possible**, and not about who made it. Then people tell you the truth, and you can repair something.
:::

This is called *blameless*. It does not mean that nobody is responsible. We are responsible together for building it in such a way that one wrong letter does not bring everything down.

## An exercise

How do you practice this, if fortunately nothing has happened? As with a fire: with a drill. We started TaskFlow with a wrong setting, `dta` instead of `data`, and wrote down the times:

```text
10:46:45  TaskFlow is running. Health: Healthy
10:46:46  Somebody has changed the folder of the database. Health: no answer
10:46:46  The process has ended
10:46:46  The log: SQLite Error 14: 'unable to open database file'.  (among 17 lines)
10:46:48  The old setting is back. Health: Healthy
```

The report is in `docs/incidents`. It has one page: in short, what people would have noticed, the course of events, why, what went well, and **what we change**.

{{sim whychain}}

## The most important row

We asked “why?” four times, and arrived at two things that had nothing to do with SQLite: **nobody tries out** a new setting before it reaches the server. And **nobody would have been told**. We will take care of both in Chapters 24 and 29.

And there was a third one. “Unable to open database file.” Which one? Where? At three in the morning, this is a riddle. Now TaskFlow says:

```text
The folder for the database does not exist: /srv/taskflow/dta.
Create it, or correct the setting ConnectionStrings:TaskFlow.
```

::: example Write it down while it is happening
An hour afterward, nobody knows any more whether the restart came before or after the message. So one person writes along: “10:52 Ben restarts the server.” Five words. In the heat of the moment, this seems like a waste. The next day, it is the most valuable thing that you have.
:::

::: why
Why “what went well”, too? It is not there to comfort anybody. In our exercise, TaskFlow **stopped aloud**, instead of quietly creating an empty database in another place. Just imagine: everybody signs in, and all tasks are gone. That it does not do so is no accident, and somebody should know it before he “improves” it.
:::

::: mistakes
- **“Human error” as the cause.** This is where the question begins.
- **Twelve things to change.** At most three, with a name and a date.
- **Writing the report, and never reading it again.**
:::

## Quick check

{{ask ch23-9}}

## Explain it yourself

{{tell ch23-9}}
