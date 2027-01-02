---
chapter: 21
lesson: 9
needs:
  - "21.8 reviews"
---

# How you say it

“The soup is too salty.” “You can’t cook.” Both come from the same spoon of soup. After the first sentence, somebody fetches water. After the second one, somebody leaves the kitchen.

## The same point, twice

| Hard to take | Easy to use |
|---|---|
| “This is wrong.” | “With an empty list, this divides by zero. `Any()` first?” |
| “Why are you doing it like this?!” | “What was the reason for the second query? I do not see it yet.” |
| “You have forgotten the tests again.” | “Which test would notice if somebody turned `<` into `<=` here?” |
| “We do not do it like this.” | “We have a helper for this in `Common`. Then it is the same everywhere.” |

::: rule About the code, with a reason
Say **what** it is about, **why** it matters, and **one way** to go on. Talk about the code, and not about the person. And ask, if you do not know something.
:::

## How important is it?

If ten comments all look the same, the other person does not know: do I have to change all of them? So write one word in front:

| Word | Meaning |
|---|---|
| **must:** | This has to change before we merge |
| **question:** | I do not understand it yet |
| **idea:** | You decide |
| **nit:** | A trifle |
| **nice:** | Do more of this |

The last one is the most often forgotten. “Nice: the test with the two clocks makes it clear at once” is not flattery. It tells somebody what he should keep doing.

{{sim sayit}}

## And on the other side

It is unpleasant to be corrected. This does not change even after twenty years. What helps:

- It is about the code. And you are more than your code.
- If somebody does **not understand** something, do not explain it only in the reply. Change the **code** or the comment. The next one will not understand it either.
- You may disagree, with a reason. If you have written back and forth twice, **talk** to each other.
- Say thank you. Somebody has given you his time.

::: example When is it good enough?
Nothing is perfect. A useful question is: “Is the program **better** afterward than before?” If yes, and nothing under *must* is open, then approve. Write the rest down as ideas for later. A perfect change that has been waiting for three weeks helps nobody.
:::

::: why
Is this not a lot of fuss about politeness? Look at what happens without it. Whoever was hurt twice makes larger pull requests, so that there are fewer of them. He asks the one who never says anything. He no longer writes down what he is unsure about. And then the review is worthless. The tone decides whether anybody still shows you his work.
:::

::: mistakes
- **Irony** in writing. It is not understood.
- **Only criticism.** After a while, nobody reads it any more.
- **Discussing matters of taste** in the thirtieth comment. Decide it once, and let a tool do it.
:::

## Quick check

{{ask ch21-9}}

## Explain it yourself

{{tell ch21-9}}
