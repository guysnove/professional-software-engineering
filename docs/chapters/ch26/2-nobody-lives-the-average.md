---
chapter: 26
lesson: 2
needs:
  - "26.1 how fast for how many"
---

# Nobody lives in the average

Two people eat in a restaurant. One has two chickens on his plate, and the other one has nothing. On average, each has eaten one chicken. The statistics are content. One of the two is not.

## One hundred answers

94 of them are quick, 5 are slow, and one is terrible:

{{code 26/Average/Program.cs 1-6}}

{{output average}}

The average says 60 milliseconds. But **not one** of the hundred answers took 60 milliseconds. Almost all took 10, and some took 400. The average is a number that nobody has experienced.

::: rule Percentile
**p95** is the time within which **95 of 100** answers came. Look at p50 for the normal case, and at p95 and p99 for the unlucky ones.
:::

It is easy to calculate: sort all times, and look at the right place.

{{code 26/Average/Program.cs 8-13}}

{{sim sorted}}

## Why the few matter

“Only 1 of 100 is slow.” That sounds like rarely. But a page often needs several answers: the list, the numbers in the menu, pictures. If somebody opens 20 pages in a morning, and each one is slow with a chance of 1 in 100, then about one in five people meets a slow one. Each day.

And it is not fair, either. It does not hit everybody in turn. It usually hits the same ones: those with the most data. Your best customers.

::: example The worst one
Should you look at the maximum? It is good to see it. But a single number depends on chance: somebody started a backup at that moment. Do not build a requirement on it. p95 and p99 are calmer. If p99 is bad day after day, there is a reason.
:::

::: why
Why does almost everybody still use the average? It is easy, each tool shows it, and it sounds precise. For things that are all similar, it is fine: the average height of adults tells you something. Waiting times are different. There is a limit at the bottom, and none at the top. A single very slow one pulls the average up, and many medium ones disappear in it.
:::

::: mistakes
- **Taking the average of several p95.** It is not the p95 of all. Take all times together.
- **Leaving out failures.** An error after 2 milliseconds makes your numbers look great.
- **p99 from 30 measurements.** For this, you need at least some hundreds.
:::

## Quick check

{{ask ch26-2}}

## Explain it yourself

{{tell ch26-2}}
