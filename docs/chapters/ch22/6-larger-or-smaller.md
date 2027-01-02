---
chapter: 22
lesson: 6
needs:
  - "22.5 the backlog"
  - "6.5 small stories"
---

# Larger or smaller?

How many kilograms does a suitcase weigh? Hard to say. But put two suitcases next to each other, lift both, and you know at once which one is heavier. People are bad at guessing numbers, and quite good at comparing. This helps with software, too.

## Points instead of hours

“How many hours do you need for this?” is an unpleasant question. Nobody knows. Interruptions are missing in the answer. And by the evening, a guess has become a promise.

::: rule Compare
Instead of guessing hours, compare: is this **larger or smaller** than what we have already built? The result is a number without a unit, called **points**.
:::

Most teams use 1, 2, 3, 5, 8, 13. The gaps grow, because our knowledge shrinks: whether something large has 11 or 12 points, nobody can tell.

To compare, you need something to compare with. In TaskFlow:

| Points | As large as |
|---|---|
| 1 | The list of the overdue tasks |
| 3 | The warning about a title that exists already |
| 8 | Tasks that wait for others, without circles |
| 13 | The notifications. Too large for one story: divide it |

## All cards at once

1. Somebody reads the story aloud. The others ask.
2. Each one secretly chooses a card with a number.
3. All turn their cards over **at the same time**.
4. If the numbers are far apart, the **highest** and the **lowest** explain why. Then again.

This is called *planning poker*. Why secretly? If the most experienced person says “3” first, suddenly everybody thinks 3.

{{sim poker}}

::: idea The conversation is worth more than the number
If one says 2 and another one says 8, somebody knows something that the others do not know. It is much cheaper to find this out now than in two weeks.
:::

## Points are not a whip

How many points a team really finishes in a sprint is called its *velocity*. It helps the team to take on a sensible amount. It is useless for everything else:

- **Comparing teams?** One says 3 where the other one says 8. They have different suitcases.
- **“Please 20 percent more points!”** You will get them. Next week, a 3 is called a 5. The program does not grow by a single line.

::: example Do without numbers
Some teams do not estimate at all. They cut all stories so that each takes a few days, and only **count** them. For the question “when?”, this is often just as good. What remains is the good part: for each story, they ask together, “Is this small enough, and have we all understood the same?”
:::

::: why
Why do people guess too low so often? Because we imagine how it goes if all goes well. Nobody imagines the strange error on Wednesday, the vacation, the question that stays unanswered for three days. We know from experience that *something* will happen, but not what. So do not ask your imagination. Ask the past: how long did something similar **really** take?
:::

::: mistakes
- **Turning points into hours.** “One point is half a day.” Then you have hours again.
- **Arguing for ten minutes about 5 or 8.** Take the larger one, and go on.
- **“Why did your 5 take so long?”** From then on, nobody gives honest numbers any more.
:::

## Quick check

{{ask ch22-6}}

## Explain it yourself

{{tell ch22-6}}
