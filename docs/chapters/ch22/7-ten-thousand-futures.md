---
chapter: 22
lesson: 7
needs:
  - "22.6 points"
---

# Ten thousand futures

The weather report does not say: “Tomorrow at 3 p.m., it will rain.” It says: “70 percent.” The computer has calculated tomorrow many times, each time with a slightly different beginning. In 70 of 100 cases, it rained. Nobody is angry at the report because it does not say “yes”. You take an umbrella.

## The average is a trap

A team has 47 points left. In the last six sprints, it finished 13, 18, 9, 16, 15 and 11 points. On average, that is 13.7. So 47 divided by 13.7: 3.4 sprints.

It sounds exact. But what does it mean? After three sprints, it may be finished if all went well. With a bit of bad luck, it takes five. The average hides this.

## Play it through

So we let the computer play. It takes one of the past sprints at random, then another one, until the 47 points are done, and counts. And this 10,000 times:

{{code 22/Forecast/Program.cs 5-19}}

{{output forecast}}

::: rule A forecast is a number with a chance
Do not say “four sprints”. Say: “**Probably** within four, and **almost certainly** within five. After each sprint, we calculate again.”
:::

This procedure is called *Monte Carlo*, after the casino. The `1` in `new Random(1)` makes sure that the same random numbers come each time, so that you can compare. It only needs what you have: a list of what was really finished.

{{sim futures}}

## What you can do with it

Now Maya can decide, instead of hoping. Does something important depend on the date? Then she takes the cautious number. Is it only for a nice announcement? Then the middle one is enough.

And if the answer is too late? There are only a few honest ways:

| | |
|---|---|
| **Less** | Leave out a story. This almost always works |
| **Later** | Move the date |
| **More people** | Helps later, if at all. First, they have to be trained, by those who should be programming |
| **Worse** | Leave out the tests. You will pay for it with interest (1.8) |

::: example What the forecast does not know
It plays the past again. If Ana goes on vacation for three weeks, this is not in it. If the list grows by five wishes each week, neither. So say it, too: “If nothing is added, and if we work as we did in the last three months.” A forecast without conditions is fortune-telling.
:::

::: why
Why not simply add 50 percent, to be safe? Many people do. Then the boss knows it, and takes it off again. Then you add 80. In the end, all numbers are lies, and everybody knows it. “Probably 4, almost certainly 5, and here is how we got there” is something you can talk about.
:::

::: mistakes
- **Giving only one number.** People only remember the number.
- **Calculating once**, and hanging it on the wall for half a year.
- **Using sprints that you wish you had had.**
:::

## Quick check

{{ask ch22-7}}

## Explain it yourself

{{tell ch22-7}}
