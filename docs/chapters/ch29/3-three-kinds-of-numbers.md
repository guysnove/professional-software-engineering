---
chapter: 29
lesson: 3
needs:
  - "26.2 nobody lives in the average"
  - "29.1 three signals"
---

# Three kinds of numbers

In a car, there is a display for the distance that you have driven. It only goes up. There is one for the fuel. It goes up and down. And if you wanted to know how long your way to work takes, you would write down each trip, because one single number would not tell you much.

## The three

| | Kind | Example in TaskFlow | You ask |
|---|---|---|---|
| Only up | **Counter** | Tasks done, e-mails by outcome | How many in a minute? |
| Up and down | **Gauge** | E-mails that are waiting | How many right now? |
| Many values | **Histogram** | Time for an e-mail, queries for a request | How was it for 95 of 100? |

::: rule The question chooses the kind
Write down the question first. Then it is clear which number you need. And if there is no question, you do not need the number.
:::

{{sim kinds29}}

## This is how it looks

In .NET, all of this is built in. You create it once, and then counting is one line:

{{code taskflow-ch29/TaskFlow.Application/Measuring/TaskFlowNumbers.cs 18-21}}

{{code taskflow-ch29/TaskFlow.Application/Measuring/TaskFlowNumbers.cs 27-31}}

Counting is an addition in memory. This is the great advantage over the log: one million requests give one million lines, but a counter remains **one** number. So you may count everything that matters.

## Little labels

`outcome` is a label (*tag*). With it, you get a separate number for `sent`, `failed` and `given_up`. This is useful, but dangerous as well: for each different value, a counter of its own is created. With three outcomes, these are three. If you take the user’s address as a label, there are 50,000, and your memory fills up. And by the way, you have built a list of your users.

::: example How many queries does this page usually send?
At Equifax, strangers sent about 9,000 queries in 76 days, and nobody was surprised, because nobody knew what was normal (20.11). So now, TaskFlow counts for each request how many queries it has sent to the database. The list needs 3. If it suddenly needs 53, somebody has built in the mistake with the 51 journeys (26.6) again. You see it on the same day, and not when the first user has 2,000 tasks.
:::

::: why
Why the median, or 95 of 100, and not the average? Because the average hides those who suffer (26.2). But there is a trap: you cannot take the average of the percentiles of two servers, either. So a histogram keeps something else: how many requests were below 10 milliseconds, how many below 50, how many below 100, and so on. Such **counts** can be added up, over ten servers and over a whole day.
:::

::: mistakes
- **A label with an endless number of values:** IDs, addresses, full URLs.
- **Renaming a number.** Somewhere, an alarm is attached to it, and is now silent forever.
- **A number without an explanation.** Write next to it what is normal, and when to have a look.
:::

## Quick check

{{ask ch29-3}}

## Explain it yourself

{{tell ch29-3}}
