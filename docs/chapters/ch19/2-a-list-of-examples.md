---
chapter: 19
lesson: 2
needs:
  - "19.1 red, green, tidy up"
  - "17.4 edges"
  - "2.3 examples first"
---

# A list of examples

Before a long trip, you write a list: passport, charger, toothbrush. Not because you would not know what a toothbrush is. But while you are looking for the passport, you do not want to have to think of the toothbrush.

## First think, then type

The rule for the parking garage: the first 30 minutes are free. After that, each started hour costs 2 euros, from the beginning, and a day costs at most 12.

Write down the examples that come to your mind, before the first line:

- 30 minutes: 0
- 31 minutes: 2 (the free half hour does not count any more)
- 60 minutes: 2, and not 4
- 121 minutes: 6, because the third hour has started
- 10 hours: 12 and not 20
- *What about 0 minutes? And two days?*

The last line contains questions. Ask them **now**, and not when somebody is standing at the barrier.

::: rule The list
Collect the examples first. Then take **one**, the simplest, and make it green. If you think of something new on the way, write it on the list, and **go on** with what you are doing.
:::

## The finished garage

Five rounds later:

{{code 19/Parking/Program.cs 1-15}}

{{output parking}}

The tests stand in the order in which they were written. Read them from top to bottom, and you read the rule. Change something in `Fee`, and run it again: how quickly do you notice it?

{{sim kata}}

::: example Practice pieces
Such a small task is called a *kata*, a word from Japanese martial arts: a fixed sequence that you repeat until it runs by itself. It is not about the parking garage. It is about the rhythm. Musicians play scales for the same reason.
:::

::: why
Why not begin with the most difficult example? Because then you need everything at once: the free time, the hours, the upper limit. With the simplest one, you first check whether everything is connected at all: the project, the test, the name. Each further example adds *one* thing.
:::

::: mistakes
- **No list**, and after the third test, wondering what comes next.
- **Following each idea at once.** An hour later, you have rebuilt five things, and nothing is green.
- **A list with only good cases.** What should be refused?
:::

## Quick check

{{ask ch19-2}}

## Explain it yourself

{{tell ch19-2}}
