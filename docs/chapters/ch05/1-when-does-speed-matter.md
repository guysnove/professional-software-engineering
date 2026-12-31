---
chapter: 5
lesson: 1
needs:
  - "3.8 a set answers “is it in here?” quickly"
---

# When does speed matter?

You could make almost any program faster. You could also spend a week on it and save a thousandth of a second that nobody notices. So before the first formula, one question is more important than all the others: does it matter here?

## The import that became slow

Here is the method from the start of this chapter. It keeps each address once.

{{code 05/Dedupe/Program.cs 9-18}}

There is one loop. It looks harmless. But `Contains` in line 15 is a loop too: it reads the list from the start until it finds the address or reaches the end. The longer the list, the longer each check.

A set answers the same question without reading everything:

{{code 05/Dedupe/Program.cs 20-29}}

{{output dedupe}}

Twice as many addresses, four times as much reading. This is what we measured, in one run on one computer:

| Addresses | With a list | With a set |
|---|---|---|
| 1,000 | 1.4 ms | 0.1 ms |
| 10,000 | 158 ms | 3.4 ms |
| 20,000 | 443 ms | 1.5 ms |
| 40,000 | 1,805 ms | 3.8 ms |

Look at the middle column of the last two rows. At 1,000 addresses, no tester would have noticed anything.

## Who feels it?

- **Users.** An old rule of thumb says: up to 0.1 seconds feels immediate. Up to about 1 second, people keep their train of thought. After about 10 seconds, their attention is gone.
- **The bill.** Slow code needs more or larger servers.
- **Other users.** While one slow request keeps a server busy, others wait.
- **You, next year.** Data grows. A program that is fine today may not be fine then.

## When it does not matter

::: rule Small and rare
If the amount of data is small **and stays small**, or if the code runs rarely, choose the version that is easiest to read.
:::

Seven days of a week, twelve months, twenty settings: any method will do. The same is true when something else takes far longer. If a call over the network takes 200 milliseconds, saving a thousandth of a millisecond next to it changes nothing.

{{sim worth}}

::: example Twelve months
A page sorts the names of the twelve months with a slow sort, on each request. Should you change it?

A slow sort needs at most about 12 × 12 = 144 steps. A computer does that in a tiny part of a millisecond, and there will not be a 13th month. Leave it, or replace it by the ready-made sort because that is easier to read.
:::

::: why
Donald Knuth wrote in 1974 that “premature optimization is the root of all evil”. People often quote this to end a discussion about speed. But he was writing about *small* savings, and in the same place he says that we should not miss the few critical parts. Choosing a set in place of a list is not a small trick. It is the right tool, and it costs you nothing.
:::

::: mistakes
- **Testing with ten rows.** With ten rows, nearly everything is quick.
- **Buying a faster server first.** It makes each step faster, but it does not change how the steps grow.
- **Making clear code hard to read for a gain that nobody has measured.**
:::

## Quick check

{{ask ch5-1}}

## Explain it yourself

{{tell ch5-1}}

## Sources

- Jakob Nielsen, [Response Times: The 3 Important Limits](https://www.nngroup.com/articles/response-times-3-important-limits/), Nielsen Norman Group.
- Donald E. Knuth, “Structured Programming with go to Statements”, *Computing Surveys*, December 1974.
