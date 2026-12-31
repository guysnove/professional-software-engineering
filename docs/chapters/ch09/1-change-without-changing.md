---
chapter: 9
lesson: 1
needs:
  - "7.7 clean up in small steps"
---

# Change without changing

You move into an old house and decide to lay the cables anew. When the work is done, each switch must still turn on the same lamp. The people in the house notice nothing. If the kitchen lamp has a new switch afterwards, then this was not only new cables. It was a change, and somebody should have been asked.

## The meaning of the word

::: rule Refactoring
**Refactoring** changes the structure of code and makes it easier to understand and cheaper to change, **without changing what it does**.
:::

This is close to the definition by Martin Fowler, whose book *Refactoring* made the word known in 1999. “What it does” means everything that a user or another program can notice: results, messages, files, mails.

| What you do | Refactoring? |
|---|---|
| Give a method a better name | Yes |
| Cut a long method into three | Yes |
| Put a rule that exists twice into one place | Yes, if both copies did the same |
| Repair a mistake | No. The result changes, and it should |
| Add a feature | No |
| Make it faster | This is called *optimization*. Measure it (Chapter 5) |

The last three are good things. They are just *other* things, and each one gets a step of its own.

{{sim isit}}

## The rhythm

1. All tests pass.
2. Make **one** small change.
3. Run the tests.
4. If they pass, save the step in Git. If not, undo it and take a smaller step.

::: idea Undo, do not search
If a test fails after a tiny step, do not search for the mistake. Throw the step away. It took two minutes, and searching can take an hour.
:::

::: example When is the right moment?
You are asked for a new shipping zone. You look at the code and see that this will hurt.

First refactor until the new zone is easy. Then add it. Kent Beck says it like this: make the change easy, and then make the easy change. The refactoring is a part of the feature, and nobody has to ask for a “refactoring week”.
:::

Other good moments: when you have finally understood a confusing method (rename it, for the next reader), and when the same thing appears for the third time.

::: why
Why not simply write it anew, and better? Because old code knows things. The strange line in the middle may be there because of a customer in Alaska. In a rewrite, you lose this knowledge, and you learn it again, one complaint after the other. The last lesson tells the most famous story about this.
:::

::: mistakes
- **“I refactored it, and I also repaired two mistakes.”** Now nobody can check it. Two steps, please.
- **A refactoring that takes three weeks on its own branch.** Small steps can go to the others each day.
- **Refactoring without tests, shortly before a release.** This is all risk.
:::

## Quick check

{{ask ch9-1}}

## Explain it yourself

{{tell ch9-1}}
