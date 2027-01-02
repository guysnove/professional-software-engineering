---
chapter: 16
lesson: 10
needs:
  - "10.9 notifications"
  - "16.9 five questions"
---

# TaskFlow: a click that takes four seconds

In Chapter 10, we were proud: if the mail server does not answer, TaskFlow tries again, three times. Good for the e-mail. But who waits during these three tries? We had not asked this question at the time.

## First, measure

A test plays two mail servers. One is down, and the other takes three seconds. Then Ana marks a task as done:

| Mail server | The click took |
|---|---|
| Is down | **4.0 seconds** (three tries, two pauses of 2 seconds) |
| Is slow | **3.1 seconds** |

Both times, the answer was “done”. Nothing was broken, and nothing was in the log. Ana was just waiting for something that she had not asked for.

## The plan

::: rule Do now, or do later
Do **now** what the user has to know: is the task saved? Do **later** what he does not wait for: the e-mail about it.
:::

{{fig ch16-click | On top, the click waits for the mail server. Below, it puts the e-mail into a queue and is finished, and a worker sends it | Before and after. The click no longer meets the mail server.}}

The channel for e-mails (10.2) no longer sends. It puts the e-mail into the queue:

{{code taskflow-ch16/TaskFlow.Application/Notifications/Channels.cs 30-37}}

And the worker sends one after the other:

{{code taskflow-ch16/TaskFlow.Infrastructure/Notifications/EmailWorker.cs 30-47}}

Three ends are possible: sent, too slow, or failed. After each of them, the next e-mail gets its turn.

{{sim fiveanswers}}

## The result

With the mail server down, the click now takes about a tenth of a second. With the slow one, it takes even less. For the user, the mail server no longer exists.

## What we give up

Honestly, because each solution has its price:

- The e-mail comes a moment later.
- What is still waiting when the app stops is **lost**. It stands in the log, and on the list of debts, as D-9.
- If more than 1,000 are waiting, no more are taken.

For a reminder, this is all right. The notification *in* TaskFlow is saved in any case. For an invoice, it would not be all right.

::: example Lifetimes again
The queue is a **singleton**: all requests and the worker must use the same one. If each request had its own queue, all e-mails would land in queues that nobody empties. No exception would tell us. So there is a line for it in the test from Chapter 13.
:::

::: why
Why did we not write `_ = sender.SendAsync(…)`? One line, and the click would be quick too. But then nobody would own it: a mistake would be lost, a server that hangs would collect more and more open connections, and when stopping, nobody would know what is missing. The queue costs 60 lines, and answers all five questions.
:::

::: mistakes
- **Moving everything into the background.** If the user has to know whether it worked, he has to wait for it.
- **Saying “the e-mail has been sent”.** It *will* be sent. Word it like this on the page, too.
- **Improving without measuring.** Where do you know from that it was the mail server?
:::

## Quick check

{{ask ch16-10}}

## Explain it yourself

{{tell ch16-10}}
