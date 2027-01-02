---
chapter: 26
lesson: 8
needs:
  - "26.4 a fair race"
  - "26.7 first look"
  - "1.8 small steps"
---

# One at a time

You sleep badly. On Monday, you buy a new pillow, drink no more coffee, go to bed an hour earlier, and take a tea. You sleep better. Wonderful! Which of the four was it? You do not know, and now you will drink this horrible tea for the rest of your life.

## The circle

::: rule Measure, change one thing, measure
1. **Measure**, and write down the conditions.
2. **Find** the narrowest place.
3. Change **one** thing.
4. **Measure again**, in the same way.
5. Did it help? **Keep** it. If not, **take it back**.
:::

Step 5 is the hardest one. You have worked on it for a day, the code is clever, and it brings nothing. Throw it away. Otherwise, it stays in the program for years, more complicated than before, and nobody knows why.

{{sim onebyone}}

## What usually helps

From most to least, in programs with a database:

1. **Do not do it at all.** Does anybody need this?
2. **Do less.** 50 rows instead of 2,000. Two columns instead of twenty.
3. **Do it where it is cheap.** Let the database count, and do not fetch everything in order to count it.
4. **Ask once** and not fifty times.
5. **An index** (Chapter 14).
6. **Do it later**, in the background (16.9).
7. **Remember the result** (Chapter 27).
8. **Calculate more cleverly.** Yes, only here.

The first ones make the program **simpler**. The last ones make it more complicated. So begin at the top.

::: example When do you stop?
When the requirement is fulfilled. Ours said: 95 of 100 within 100 milliseconds. We got to 56. We have ideas how to get to 30. We have written them down, and **not** built them. Nobody is waiting for it, and each of them would make the code longer. To stop is a decision, too, and you need a number for it.
:::

::: why
Is “premature optimization” not bad? This sentence is often used to excuse everything. What is meant is: do not make your code **complicated** for a speed that nobody has measured. It does not mean that you should ask the database in a loop, because “we can still optimize it later”. Writing simply and choosing the right data structure costs nothing. Do it at once. Clever tricks: only with a measurement.
:::

::: mistakes
- **Three changes, one measurement.**
- **Keeping what has brought nothing**, because it was so much work.
- **No note about it.** In a year, somebody will try the same thing again.
:::

## Quick check

{{ask ch26-8}}

## Explain it yourself

{{tell ch26-8}}
