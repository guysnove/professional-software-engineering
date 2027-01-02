---
chapter: 18
lesson: 8
needs:
  - "18.5 own data"
  - "16.11 wait for the event"
---

# Red now and then

In a village, there was a boy who watched the sheep. Twice, he cried “Wolf!” because he was bored, and everybody came running. The third time, there was a real wolf. Nobody came. Each of them had heard him. They had only learned that it meant nothing.

## The test that cried wolf

A test that is sometimes green and sometimes red, although nobody has changed anything, is called **flaky**.

::: rule Flaky
A test that is red now and then is a **mistake**: in the test, or in the program. Look for the cause. Do not run it again until it is green.
:::

“But it is only one in a thousand!” Let us calculate:

{{code 18/NowAndThen/Program.cs 1-5}}

{{output nowandthen}}

With a thousand tests, more than every second run is red, for nothing. Soon, nobody looks any more.

Google wrote in 2016 that almost 16 percent of its tests showed this at some time, and that about 1.5 percent of all runs were affected. They have a great deal of experience with tests. So it can happen to anybody. What matters is what you do next.

{{sim wolf}}

## The usual suspects

| Cause | How you notice it | Repair |
|---|---|---|
| **Shared data** | Alone, it is green. Together, it is red | Own data (18.5) |
| **Order** | Red if another one runs first | No test needs another one |
| **Time** | Red on slow computers | Wait for the event (16.11) |
| **The clock** | Red at midnight, at the end of a month, in summer time | A clock that you turn yourself |
| **Outside** | Red if the network is down | Replace it |
| **Side by side** | Red only under load | Perhaps a real race in the program! |

The last one is the reason why “just run it again” is dangerous. Perhaps it is not the test that has the problem.

::: example How to catch it
1. Keep the output of the red run. It is the only trace.
2. Run the test alone, a hundred times. Still green? Then it is the others: data or order.
3. Run it while the computer is busy. Red now? Then it is the time.
4. Repair the cause, and run it a hundred times again.
:::

::: why
What if you do not find the cause today? Then take the test out of the daily run, and write a task for it, with a name and a date. An honest gap is better than an alarm that nobody believes. But it must not stay there. A test in the drawer protects nobody.
:::

::: mistakes
- **“Three tries, and one green is enough.”** The mistake in the program is then red only in one of a hundred runs, and disappears from view.
- **Longer pauses.** They make the mistake rarer, and the run slower.
- **Nobody is responsible.** Whoever sees it first takes care of it.
:::

## Quick check

{{ask ch18-8}}

## Explain it yourself

{{tell ch18-8}}
