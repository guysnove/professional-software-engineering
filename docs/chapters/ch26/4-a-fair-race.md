---
chapter: 26
lesson: 4
needs:
  - "26.2 percentiles"
  - "24.5 staging"
---

# A fair race

Two runners, the same distance. One runs in the morning, downhill, in running shoes. The other one runs at noon, uphill, with a backpack. The first one wins. What have you found out?

## A program for asking

To know how TaskFlow behaves with several people, somebody has to ask it a lot. `tools/load.cs` does this, in about 50 lines. Some invented users, each of whom does the same:

```text
as long as there is time:
    look at the clock
    fetch the page, completely
    look at the clock again, and write it down
```

In the end, it sorts the times, and prints p50, p95 and p99, how many there were in a second, and how many **errors**.

| Kind | Question |
|---|---|
| *Load test* | Are we fast enough with as many people as we expect? |
| *Stress test* | When does it break, and **how**? |
| *Soak test* | What happens after 24 hours? (Does the memory grow?) |
| *Spike test* | What if 1,000 come at once? |

## Rules for a fair race

::: rule Write down the conditions
A number without its conditions is worthless. Measure **before and after** in the same way, on the same computer, on the same day.
:::

- **As it really runs:** built with `-c Release`, with the settings of the real server.
- **Enough data**, and the same each time. `tools/seed.cs` invents 2,000 tasks with a fixed beginning for the random numbers.
- **Warm up.** The first requests are slow, because .NET is still translating the code. Do not count them.
- **Nothing else** running on this computer.
- **Something to compare:** also measure a page that you do **not** change. If it is suddenly faster, too, something is wrong with your measuring.

{{sim fairrace}}

::: example Our first measurement was wonderful
950 answers a second, 1 millisecond each! We were proud for about ten seconds. Then we looked to the right: **7,604 errors**. The program for the invented tasks had failed, and we had measured how fast TaskFlow says “there is no such page”. So always look at the errors first, and then at the times. And now and then, look at the page yourself.
:::

::: why
Are five users not very few? They never pause. A real person reads for ten or twenty seconds, and then clicks. So five of these restless ones are as much work as a hundred or more real people. If you want to be exact, build in pauses. For comparing before and after, it is enough without them.
:::

::: mistakes
- **Measuring the real server** at noon.
- **Starting it with `dotnet run` in Development.** Then you measure the help for developers.
- **Forgetting your own protection.** TaskFlow allows 20 API requests in 10 seconds. Without thinking of it, you measure how quickly it refuses.
:::

## Quick check

{{ask ch26-4}}

## Explain it yourself

{{tell ch26-4}}
