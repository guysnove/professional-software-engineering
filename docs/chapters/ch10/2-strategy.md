---
chapter: 10
lesson: 2
needs:
  - "10.1 name, problem, solution, price"
  - "9.5 a table or a class for each case"
---

# Strategy: one job, several ways

You want to go to the station. You can walk, take the bus, or call a taxi. The job is the same: arrive at the station. The ways are different, and you decide shortly before you leave. Your friend who waits at the station does not care which way you took.

## The shape

::: rule Strategy
**Strategy:** put several ways to do one job behind the same interface, so that they can be exchanged. The code that uses them does not change when a new way comes.
:::

Here are three ways to write it, for the order of a list of jobs:

{{code 10/Strategy/Program.cs 4-23}}

{{output strategy}}

The first one needs these types:

{{code 10/Strategy/Program.cs 29-31}}

## Which one is best?

All three are right. They cost differently:

| | Classes | Functions in a dictionary | `switch` |
|---|---|---|---|
| A new way | A new class | A new line | Edit the `switch` |
| The way needs a database or a clock | Easy, through the constructor | Awkward | Awkward |
| Lines of code | Most | Few | Few |
| Good for | Ways with a life of their own, used in many places | Ways that fit into one line | Two or three fixed cases, chosen in one place |

::: idea Take the lightest one
TaskFlow sorts its list with a `switch` (9.9). There are three orders, chosen in one place. A strategy would be too much there. You can move up later, when you need it. That is a small refactoring.
:::

{{sim lightest}}

## You use it already

- `list.Sort(comparer)` takes a strategy for comparing two things.
- `TimeProvider` is a strategy for the time: the real clock in the app, and a fake one in the tests.
- `IPasswordHasher` in TaskFlow is a strategy for protecting passwords.

::: example Two export formats
TaskFlow shall export tasks as CSV or JSON. It is decided in one place, and nobody expects a third format. Interface, or `switch`?

A `switch`. If a third and a fourth format come, or if the choice is needed in several places, change it then.
:::

::: why
Chapter 9 turned shipping zones into a table. Is this not the same? Nearly. In a table, the *numbers* differ. With strategy, the *behavior* differs. Sorting by day and sorting by priority are different actions, and you cannot write them as two numbers in a row.
:::

::: mistakes
- **An interface with a single class behind it, for years.** Then there is no choice, and so no strategy.
- **The caller asks which one it has:** `if (order is ByDay)`. Then the exchange does not work any more.
- **Ways that need different inputs.** If one wants a country and the other does not, the common interface gets ugly. Perhaps it is not one job.
:::

## Quick check

{{ask ch10-2}}

## Explain it yourself

{{tell ch10-2}}
