---
chapter: 22
lesson: 5
needs:
  - "6.8 must, should, could, won’t"
---

# One list, one order

Three friends want to renovate a house. Each has a list, and on each list, everything is “very important”. So they begin with what is the most fun: they paint the living room. A week later, the electrician comes and opens the walls. Nobody had done anything wrong. There was only no common order.

## The backlog

::: rule Backlog
The **backlog** is **one** list of everything that could be built, in **one** order. What is on top comes next.
:::

On top, the stories are small and clear, with examples. Further down, a single line is enough. Whoever works out everything down to the end works for the wastepaper basket: half of it will look different in three months, or be gone.

The list is no promise. It is the best guess of today. So somebody has to tidy it up regularly: divide, reorder, and above all, **delete**.

## Most value first?

In Chapter 6, we used value and effort: much value for little work comes first. Let a program do it with our stories for the teams:

{{code 22/Order/Program.cs 1-8}}

{{code 22/Order/Program.cs 10-17}}

{{output order}}

The first order would be a small disaster: we would begin by giving tasks to members of a team, and teams do not exist yet. And before the second story is finished, everybody could read the tasks of everybody else.

So a second rule is needed: **nothing before what it needs**. Now “Create a team” comes first, although it has little value by itself.

{{sim pullnext}}

## What a program cannot see

- **What we do not know.** If we are not sure whether an idea works at all, we try it out *first*, even if it brings no value yet. A small, limited experiment for this is called a *spike*: two days, and then we know more.
- **What gets more expensive by waiting.** A rule that will be law in March is worth little in April.
- **What belongs together** in the head of Maya.

So the program makes a first suggestion. People make the order.

::: example A wish that is two years old
At the bottom of the list, there are 140 entries. “Export to fax.” Does anybody still want this? Nobody dares to delete it. Try it: throw away everything that nobody has touched for a year. What is really important will come back by itself, with a voice and a name.
:::

::: why
Why *one* order, and not “these ten are all priority 1”? Because on Monday morning, somebody has to begin with *something*. If the list does not say with what, each person decides alone, usually for what is nicest. “Everything is important” is no decision. It is a refusal to make one.
:::

::: mistakes
- **Ordering by who shouts the loudest.**
- **Detailing everything in advance.** See above: the wastepaper basket.
- **“Set up the database” as the first entry.** Who can try that out? Better: a very thin slice through everything (6.5).
:::

## Quick check

{{ask ch22-5}}

## Explain it yourself

{{tell ch22-5}}
