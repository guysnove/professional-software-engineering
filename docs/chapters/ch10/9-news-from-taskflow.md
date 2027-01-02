---
chapter: 10
lesson: 9
needs:
  - "10.2 strategy"
  - "10.3 observer"
  - "10.6 decorator"
  - "6.10 requirements for notifications"
  - "4.10 tasks that wait for others"
---

# TaskFlow sends news

Ana finishes “Order logo”. Somebody has waited for this: the task “Print flyers” can start now. And a second thing: “Call supplier” is due tomorrow, and nobody has opened TaskFlow since Monday. In both cases, TaskFlow knew something important, and said nothing.

## What is wanted

The requirements from Chapter 6 are waiting. We build all of them that need no teams:

- two days before a task is due, its owner gets one message (FR-NOTE-2)
- messages can be read and marked as read (FR-NOTE-3)
- who wants it gets them by e-mail too (FR-NOTE-4)

And there is a new one. Since Chapter 4, tasks can wait for other tasks. If a task becomes free, its owner hears about it (FR-NOTE-5). It is in the document now, with a line that says when and why.

## The plan

{{fig ch10-news | Two triggers at the top: a completed task, and a check each hour. Both lead to the factory for messages, then to the notifier, and then to two channels: in TaskFlow, and e-mail. The e-mail goes through a wrapper that tries again, and an adapter for the mail class. | The way of a message. Each box does one job.}}

| Piece | Pattern | Its job |
|---|---|---|
| `TaskEvents` | Observer | Announces that a task is completed |
| `NotificationFactory` | Factory | Builds each message: words, link, key |
| `INotificationChannel` | Strategy | One way to deliver |
| `RetryingEmailSender` | Decorator | Tries up to three times |
| `SmtpEmailSender` | Adapter | Makes the mail class of .NET fit |
| `EfNotificationRepository` | Repository | Five questions to the database |

## Two pieces up close

The announcer has one line that matters. It does not know what the others do:

{{code taskflow-ch10/TaskFlow/Notifications/TaskEvents.cs 13-22}}

The form and the API both call `CompletedAsync`. So both doors behave the same (8.9).

The notifier does not know which channels exist either:

{{code taskflow-ch10/TaskFlow/Notifications/Notifier.cs 12-28}}

If the mail server does not answer, lines 23 to 26 write this down and go on. The message in TaskFlow still appears.

::: rule The same news has the same key
Each message has a key, such as `due:7:2026-11-20`. Before sending, TaskFlow asks whether this user already has this key. The check runs each hour, but the news comes once. If the date moves, the key is a new one, and so is the news.
:::

And if two checks run in the same moment? Both ask, both hear “no”. Then the database refuses the second one, because the pair of user and key must be unique there. That is the last guard.

{{sim news}}

## It did not start

The first attempt to register the e-mail looked good:

```csharp
builder.Services.AddSingleton<IEmailSender, SmtpEmailSender>();
builder.Services.AddSingleton<IEmailSender, RetryingEmailSender>();
```

TaskFlow refused to start:

```text
A circular dependency was detected for the service of type 'IEmailSender'.
RetryingEmailSender -> IEmailSender -> RetryingEmailSender ...
```

(We have shortened the names.) Who asks for an `IEmailSender` gets the *last* one that was registered: the wrapper. But the wrapper needs an `IEmailSender` too, and gets itself. So we must say what is wrapped around what:

{{code taskflow-ch10/TaskFlow/Program.cs 59-62}}

::: example What does a new channel cost?
The team wants the news in its chat. One new class with about twenty lines, and one or two lines in `Program.cs`. In the notifier, the observers, the controllers and the other channels, **nothing** changes. This was the aim.
:::

::: why
Two honest limits. The news is sent after the task has been saved. If the computer stops exactly in between, the message is lost. And everything happens while Ana waits for her page. A slow mail server means a slow click. For TaskFlow today, this is acceptable. Chapter 28 shows how large systems solve it.
:::

::: mistakes
- **Writing the message in each channel.** Then the wording differs, and one of them contains the private notes. Here, only the title and a link are sent, and this is decided in one place.
- **Hiding errors.** The notifier catches them *and* writes them to the log.
- **Sending e-mails to everybody at once.** It is off until the user turns it on.
:::

14 tests are new, 109 in total.

## Quick check

{{ask ch10-9}}

## Explain it yourself

{{tell ch10-9}}
