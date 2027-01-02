---
chapter: 26
lesson: 9
needs:
  - "26.7 where the time goes"
  - "26.8 one change at a time"
---

# TaskFlow: two thousand tasks

For many chapters, there has been a note in our list of debts: “The page of a task loads all tasks. Measure again in Chapter 26.” Now we have a Maya with 2,000 tasks, and a stopwatch.

## Before

| Page | 1 user, p95 | 5 users, p95 | Size |
|---|---|---|---|
| Projects | 2 ms | 8 ms | 4 KB |
| One task | 50 ms | 107 ms | 150 KB |
| **The list** | **84 ms** | **396 ms** | **1.9 MB** |

With five users, the list takes four times as long as we have promised.

## What does it do there?

It loads 2,000 tasks. And since the first book, also all their **steps**, because the list shows “2 of 3 steps done”. 6,000 rows, each of which becomes an object. Then it builds 2,000 table rows, and sends 1.9 megabytes. Nobody scrolls through 2,000 rows.

And the page for a **single** task? It has a field “may wait for”. For this, it loads all other tasks: with notes, date, priority. And then it uses the title.

::: rule Do not fetch what you do not show
For each row and each column, ask: does anybody **see** it? If not, leave it in the database.
:::

## Two changes, one after the other

**First:** 50 tasks on a page. And the database counts the steps, for exactly these 50, in a single question:

{{code taskflow-ch26/TaskFlow.Infrastructure/Data/EfTaskRepository.cs 44-52}}

**Second:** for the field, only what it shows:

{{code taskflow-ch26/TaskFlow.Application/Services/IDependencyRepository.cs 7-8}}

## After

| Page | 1 user, p95 | 5 users, p95 | Size |
|---|---|---|---|
| Projects | 2 ms | 7 ms | 4 KB |
| One task | 12 ms | 34 ms | 150 KB |
| **The list** | **16 ms** | **56 ms** | **66 KB** |

Instead of 21 lists in a second, the same computer now manages 141. For each one, it needs about 3 MB of memory instead of 25. And the promise of 100 milliseconds holds.

Notice the first row. We have not touched the page with the projects, and its numbers have stayed almost the same. This tells us that we have measured fairly.

{{sim lesswork}}

::: example It has become one question more
Before, the list asked the database four times. Now five: counting the steps is a new one. And it is still six times as fast. So the number of questions is a hint, and not the aim. The aim is **less work**.
:::

## What we have not done

Searching and sorting still load all tasks of a user, because a database does not know our rule about priorities. With 2,000 tasks, this is all right. With 50,000, it is not. And the field still contains 1,999 titles. Both are written down in `docs/performance.md`, together with the numbers and the way we measured. Whoever wants to know in a year whether it has become slower can simply repeat it.

::: why
Why did nobody notice it earlier? Because it was right. Each test was green, the page showed the correct tasks. “Slow” is not an error that a normal test finds. This is why there is now a requirement with a number, and a test that counts the questions. A test that measures *time* in the automatic build would be red now and then, because these computers are sometimes busy (18.8). We have decided against it, and said so.
:::

::: mistakes
- **Pages of 50, and a number above them that counts only these 50.** The line “41 of 60 still to do” has to count all.
- **Forgetting the filter on page 2.** We have a test for it.
- **Loading all 2,000 first, and then showing 50**, and calling it finished. We still do this, but we know it.
:::

## Quick check

{{ask ch26-9}}

## Explain it yourself

{{tell ch26-9}}
