---
chapter: 28
lesson: 9
needs:
  - "28.6 at least once"
  - "14.5 a transaction"
  - "16.9 the queue in memory"
---

# TaskFlow: the outbox

Since Chapter 16, there has been a note in our list of debts: “E-mails wait in memory. What is still waiting when the app stops is lost.” With each delivery, TaskFlow stops. And if the mail server is gone for a minute, three quick tries do not help, either. Today, we pay it.

## Two gaps

When Ana finishes a task, and another one was waiting for it, three things happen: the task is marked as done. A message appears in TaskFlow. And an e-mail is sent. In between, the plug can be pulled at any point.

```text
the task is done          saved in the database
                    ←  here
the message               saved in the database
                    ←  or here
the e-mail                handed over to another computer
                    ←  or here
```

If it happens at the first arrow, the task is done, and nobody will ever hear about it. No later run notices it.

## An outbox on the desk

In an office, there used to be a tray for outgoing mail. You put the letter in, and you were done. Somebody came by regularly and took it to the post office. If the post office was closed, the letter stayed in the tray.

::: rule Outbox
Write the message into **your own database**, in the **same transaction** as the change. Somebody else sends it **afterward**, again and again, until it works.
:::

An e-mail is now a row in a table. So the task, the message and the e-mail are saved **together**, or not at all:

{{code taskflow-ch28/TaskFlow.Application/UseCases/CompleteTask.cs 11-17}}

{{code taskflow-ch28/TaskFlow.Infrastructure/Data/EfUnitOfWork.cs 7-14}}

No arrow is left in between.

## Somebody comes by regularly

Each five seconds, a job looks for rows that are due. For each one, it first **takes** it:

{{code taskflow-ch28/TaskFlow.Infrastructure/Outbox/OutboxSender.cs 31-37}}

This is one single statement, and the database only lets one in at a time. If two copies of TaskFlow (27.10) look at the same moment, one of them gets a 1 back, and the other one a 0. And “taken” has an end: if the one who took it falls over, another one may have it after a minute.

If sending fails, the row stays. With the number of tries, the reason, and the time of the next one: after 30 seconds, 1 minute, 2, 4 … After eight tries, which is about an hour, it is put aside. Then a person has to look.

{{sim outbox28}}

## Pull the plug

We tried it for real. The mail server is gone, and a reminder is due. Then we look into the table:

```text
attempts 2   “Failure sending mail.”   not sent
```

Then we end TaskFlow the hard way (`kill -9`, as if somebody had pulled the plug). Look again: the row is there. Start it again, this time with a mail server:

```text
attempts 2   sent
Subject: TaskFlow: Due today: Call the bank
```

::: example What the tests told us
The architecture test turned red: “Notifications uses Data, Data uses Notifications. A circle!” We had put the new class into the wrong folder. And then, one test ran for six minutes, and did not end. It turns the clock forward by two weeks. Our job, which looks each five seconds (in the tests, ten times a second), was hanging on the same clock. So it wanted to make up for twelve million looks. Since then, it uses the real clock, with a comment that says why.
:::

::: why
Why not a real message queue such as RabbitMQ? It would be one more server to look after, for a few e-mails a day. And above all: the gap would still be there. First save in our database, then put it into the queue: between the two, the plug can be pulled. So even with a large queue, people build an outbox **in front** of it. The database that we already have can do both at once.
:::

::: mistakes
- **Sending within the transaction.** If it is rolled back afterward, the e-mail is out already.
- **Forgetting to clean up.** Sent rows are deleted after 30 days, and there are names and addresses in them.
- **Nobody looks at what has been put aside.** This comes in Chapter 29.
:::

## Quick check

{{ask ch28-9}}

## Explain it yourself

{{tell ch28-9}}
