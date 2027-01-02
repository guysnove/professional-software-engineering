---
chapter: 26
lesson: 3
needs:
  - "22.4 begin less, finish more"
  - "26.2 percentiles"
---

# The narrowest place

A snack bar. One person takes the orders, two people stand at the grill, one takes the money. The line goes out to the street. The owner buys a faster cash register. The line goes out to the street.

## Two different things

| Word | Question | At the snack bar |
|---|---|---|
| *Response time* | How long does **one** person wait? | 12 minutes until the burger is there |
| *Throughput* | How many are served **in an hour**? | 30 burgers |

They are related, but they are not the same. With a second grill, more people are served in an hour. But the burger itself does not get done faster. With thinner burgers, each one is done faster.

::: rule Bottleneck
The **narrowest place** decides how much gets through. Whoever makes another place wider changes nothing.
:::

{{sim snackbar}}

## Why the line grows so suddenly

The grill manages 30 burgers an hour. If 15 people come, hardly anybody waits. With 25, there is a small line. And with 29? You would think: it is still enough. But people do not come at regular intervals. Sometimes there are three at once. If there is hardly any room left, the line never gets shorter again.

So a server at 50 percent feels fast, at 80 percent still all right, and at 95 percent, suddenly everybody is waiting. It is not “a little slower”. It tips over.

## Which place is it?

| What you see | What it probably is |
|---|---|
| The processor is at its limit | Too much to calculate for each request |
| The processor is bored, and still everybody waits | Somebody is waiting for somebody: the database, another server, a lock |
| The memory keeps growing | Something is collected and never thrown away |
| The disk or the network is at its limit | Too much is read or sent |

::: example The next narrowest place
You have found the grill, and bought a second one. Now 60 burgers an hour are possible. But the person at the cash register manages only 50. So now **he** is the narrowest place. This is no bad luck, it is always like this. Measure again after each change, otherwise you go on widening the grill.
:::

::: why
Why does one not simply buy a larger server? Sometimes this is the best solution! If a day of work costs more than a year of a larger server, buy the server. But it only helps if the processor or the memory is the narrowest place. If your program waits for 500 questions to the database one after another, it will wait just as long on the most expensive computer in the world.
:::

::: mistakes
- **Improving where you enjoy it**, and not where it is narrow.
- **Planning a server at 95 percent**, because everything else would be a waste.
- **Mixing up response time and throughput.** “We serve 1,000 a second” says nothing about how long one waits.
:::

## Quick check

{{ask ch26-3}}

## Explain it yourself

{{tell ch26-3}}
