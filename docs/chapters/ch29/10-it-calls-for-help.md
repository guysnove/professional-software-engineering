---
chapter: 29
lesson: 10
needs:
  - "28.9 the outbox"
  - "29.7 a guard from outside"
---

# TaskFlow: it calls for help itself

Since the last chapter, TaskFlow puts an e-mail aside after eight tries. Then it lies there. In the log, there is one line, among thousands. That is as if somebody had written “Help!” on a slip of paper, and put it into his own desk drawer. Today, TaskFlow learns to call.

## What is new

- **Four numbers** of its own: tasks done, e-mails by outcome, how long an e-mail takes, queries for each request.
- **Two health pages**, as in lesson 7.
- **A guard**, `Deploy/watch.sh`, for another computer. 25 lines.
- **A page for the administrator** at `/admin/emails`: what was given up, and why. And a button “Try all again”. The address and the text are not there. Nobody needs them for the repair.
- **A page with instructions**, `docs/operations.md`, with what is normal, what we aim at, five alarms, and what to do for each one.

::: idea From a line to a call
A line in the log waits until somebody comes. An alarm **goes to** somebody. Between the two, there is a guard that asks again and again, from outside.
:::

## We break it on purpose

An exercise, with the real program. We enter a wrong port for the mail server, 2525. Nobody is listening there. A reminder is due. To make it quicker, TaskFlow gives up after 3 tries here. On another “computer”, the guard is running. This is what it writes, and nothing has been left out:

```text
12:40:52 A-4, tomorrow: e-mails are stuck: 0 waiting, 1 given up in the last 24 hours, 0 overdue
```

One single message. In the meantime, `/health` says `Healthy` all the time, and so it should: TaskFlow is running, and people can work.

On the page of the administrator, there is the reason:

```text
Failure sending mail. <- Connection refused
```

The second half is new. Before, we only logged the outermost message, “Failure sending mail.” Well, thank you. The real cause was **inside** the exception, in `InnerException`. Now we follow the chain down. “Connection refused” means: the address is right, but nobody is there. So, the port!

We repair the setting, start again, and click on “Try all again”:

```text
12:41:06 over: the e-mails get out again
```

Nothing was lost. Then we pulled the plug on TaskFlow itself, to test the other alarm, too:

```text
12:41:12 A-1, NOW: TaskFlow does not answer. What to do: docs/operations.md
12:41:18 over: TaskFlow answers again
```

{{sim spy29}}

## Counted only when it is true

A small detail. Where do you count a finished task?

{{code taskflow-ch29/TaskFlow.Application/UseCases/CompleteTask.cs 12-17}}

**After** the transaction, and not in the middle of it. Inside, everything could still be taken back, and the number would contain tasks that never happened. Numbers that are “almost right” are worse than none, because nobody trusts them any more.

::: example What the exercise showed in addition
With the real settings, TaskFlow tries for about an hour before it gives up. So the alarm comes an hour late! Is this bad? For a reminder, no. We have written it into the report as an open question: should it come after the fourth failure already? Then it might also come for each short hiccup of the mail server. We will decide in a month, when we know how often this happens.
:::

::: why
Why no large system with colorful curves? There are wonderful ones, and as soon as you look after several programs, take one. TaskFlow is prepared for it: one setting, and the numbers go there. But a shell script with 25 lines that somebody reads beats a dashboard with 60 curves that nobody looks at. Two of our five alarms (too many errors, too slow) cannot work yet without a collector. That is written in the instructions, too, so that nobody relies on them.
:::

::: mistakes
- **Testing the alarm by waiting for a real incident.**
- **Catching an exception and logging only `e.Message`.** The best part may be inside.
- **Writing “monitored” on the list** if nobody gets the message.
:::

## Quick check

{{ask ch29-10}}

## Explain it yourself

{{tell ch29-10}}
