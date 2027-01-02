---
chapter: 29
lesson: 2
needs:
  - "20.10 what does not belong in the log"
  - "29.1 three signals"
---

# A diary that you can search

“Dear diary, today a woman with a red coat was here again, and she wanted money back, I think 80 dollars, because of the thing with the card.” Lovely to read. And now find out from 20,000 of these pages how many people wanted more than 50 dollars back.

## Sentences, or fields?

::: rule Structured logging
Write down each event with **named values**, and not only as a sentence. The person gets the sentence. The program gets the fields.
:::

This is how small the difference is in the code:

```csharp
logger.LogWarning($"Order {orderId} refused, total {total}");             // a finished sentence. The values are gone
logger.LogWarning("Order {OrderId} refused, total {Total}", orderId, total);   // a template, and two values with names
```

The first line puts the text together **before** the log sees it. In the second one, there is no `$`. The log gets the pattern and the values separately, and keeps both. This small program shows what happens inside:

{{code 29/Diary/Program.cs 7-13}}

{{output diary}}

A search for `OrderId` and `Total` needs no guessing. And since the template is always the same, you can also ask: “How often did this kind of event happen today?”

{{sim diary29}}

## How loud?

| Level | For whom | In TaskFlow |
|---|---|---|
| Debug | You, while looking for a mistake. Off in production | |
| Information | Normal, and good to know later | Task 7 marked done |
| Warning | Unexpected, but taken care of | An e-mail failed. The next try is in 30 seconds |
| Error | Something did **not** work, and somebody should look | An e-mail was given up |
| Critical | It cannot go on | The database is gone |

If everything is an “Error”, nobody looks any more. A good test: would I want to do something about it tomorrow? If not, it is not an error.

## The red thread

100 people click at the same time. Their lines are all mixed up. Which ones belong together? .NET gives each request a number, the **trace ID**, and writes it on each line, if you let it. In `appsettings.Production.json`, one word is enough for this: `"IncludeScopes": true`. Since then, one search brings back the whole story of a single request.

::: example What you would like to know at three in the morning
Imagine that you are standing in front of the log at night, and something is broken. What do you wish for? *Which* order, *what* was tried, *what* came back, and *what happens next*. “E-mail 1: attempt 2 failed (Failure sending mail. <- Connection refused). Next one at 17:40:51.” This line needs no explanation. Write for this person. It could be you.
:::

::: why
Why not simply log everything? You can search afterward! Three reasons. It costs money: logs are stored and moved, and with many users, this becomes a serious bill. It hides the important things among the unimportant ones. And each line is a place where something may stand that does not belong there: names, addresses, passwords (20.10). One good line for each event is enough.
:::

::: mistakes
- **The `$` in front of the template.**
- **Whole objects:** the user with everything that belongs to him. An ID is enough.
- **The same mistake at five levels**, each time with “Error”. Log it where it is dealt with (16.3).
:::

## Quick check

{{ask ch29-2}}

## Explain it yourself

{{tell ch29-2}}
