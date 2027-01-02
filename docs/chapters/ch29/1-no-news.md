---
chapter: 29
lesson: 1
needs:
  - "24.10 delivered"
  - "28.9 what was given up"
---

# No news is not good news

A restaurant. The soup has been too salty for three days. How many guests tell the cook? One, perhaps. The others pay, smile, and never come back. In the evening, the cook says: “Nobody has complained.”

## Silent users

Most people do not report a mistake. They reload the page. They try it on another day. They take another program. And whoever does write often says only: “It doesn’t work.”

::: rule Working is something that you check
“Nobody has complained” is not a measurement. A program in use must **tell by itself** how it is doing.
:::

{{sim nonews}}

## Three questions, three signals

| Question | Signal | Example |
|---|---|---|
| What happened with **this** request? | **Log**: one entry for each event | “Order 1043 refused: card expired” |
| How is it going for **everybody**? | **Numbers** (*metrics*): added up over time | 40 orders in a minute, 3 of them refused |
| **Where** did the time go? | **Traces**: the way of one request | 292 of 328 milliseconds in the warehouse |

Each of them alone leaves something open. The numbers say *that* something is slow. The trace says *where*. The log says *why*. The next three lessons take them one by one.

## Known and unknown questions

Two words are often mixed up:

- **Monitoring**: you ask questions that you know already. “Are more than 2 of 100 requests failing?”
- **Observability**: you can also answer questions that you did **not** think of before, without delivering a new version first. “Why is it slow only for people in the evening with more than 500 tasks?”

For the second one, you need signals with details, and a way to get from one to the other.

::: example What does TaskFlow say so far?
For each request, there is a line in the log: page, status, milliseconds. So with patience, you can find out a lot. But who reads thousands of lines on a Monday morning? And what about things that are **not** in the log, because they did not happen? “No e-mail has been sent since Saturday” is not an event. Nobody writes a line about it.
:::

::: why
Is this not the job of other people, “the operations”? It used to be. One group built it, and handed it over the fence to another one that had to keep it running. The builders never heard about what hurt at night. Today, many teams say: whoever builds it also looks after it. This is not a punishment. If you are woken up yourself by a bad error message, you write better ones the next day.
:::

::: mistakes
- **Building in the signals after the first incident.** Then they are missing in exactly this one.
- **Collecting everything**, and looking at nothing.
- **Only looking at the computer:** the processor is at 20 percent, and nobody can sign in.
:::

## Quick check

{{ask ch29-1}}

## Explain it yourself

{{tell ch29-1}}
