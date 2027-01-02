---
chapter: 22
lesson: 4
needs:
  - "22.3 sprints"
  - "3.6 queue"
---

# Begin less, finish more

A kitchen with one cook and eight orders. He begins all eight at once: onions for the first, water for the second, dough for the third. Everybody can see how hard he is working. After an hour, there are eight half-finished meals, and eight hungry guests. If he had cooked one after the other, four of them would already have eaten.

## A board with a limit

The idea comes from the factories of Toyota, and is called *Kanban*. All work hangs on a board, as cards. They wander from left to right:

```text
Ready        In progress (3)    In review (2)    Done
─────        ───────────────    ─────────────    ────
Leave        Create a team      Overdue list     Login
Overview     Members only                        Search
Chat         Assign a task
```

::: rule A limit for what has been begun
Only so many cards may be in a column at once (**work in progress**, *WIP*). If it is full, you do not begin anything new. You **help to finish something**.
:::

In the picture, somebody has just become free. “In progress” is full. So he does not take “Leave”. He reads the overdue list, so that it can go to *Done*.

{{sim juggle}}

## The calculation behind it

Ten cards, with the day on which somebody began, and the day on which each was finished:

{{code 22/Flow/Program.cs 9-15}}

{{output flow}}

::: idea Little’s law
How long a card takes = how many are in progress ÷ how many are finished each day.
:::

It comes from mathematics and holds for each queue, in the supermarket, too: as an average over a long time. And there is something astonishing in it: you want each card to take half as long? You do not have to work twice as fast. Begin **half as many** at once.

## Scrum or Kanban?

| | Scrum | Kanban |
|---|---|---|
| The beat | Fixed steps | None. If there is room, the next card comes |
| Fits | Building something new, with a goal | Work that arrives when it likes: repairs, questions, operation |
| Protects against | Changes that nobody sees | Too much at once |

Many teams mix both: steps with a goal, and a board with a limit. And if you are alone: a board with three columns, and the limit 1. Honestly, try it.

::: example The fullest column
Look at the board for a minute. Where are the cards piling up? If six of them are hanging in “In review”, it does not help if everybody programs faster. Then there will be eight. The narrow place is the reading. A limit makes it visible: nobody *can* go on until somebody reads.
:::

::: why
Is it not a waste if somebody has nothing to do for an hour because a column is full? It feels like this. But a motorway on which each meter is used has a name: traffic jam. A little room is what keeps everything moving. And there is always something to do: read, test, or ask the others, “What can I take off your hands?”
:::

::: mistakes
- **A board without a limit.** That is only a colorful list.
- **Raising the limit as soon as it hurts.** This pain is the information.
- **A column “Blocked”** in which cards live for months.
:::

## Quick check

{{ask ch22-4}}

## Explain it yourself

{{tell ch22-4}}
