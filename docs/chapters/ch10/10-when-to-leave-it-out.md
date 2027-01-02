---
chapter: 10
lesson: 10
needs:
  - "10.2 the lightest answer"
  - "7.10 enough abstraction"
---

# When to leave it out

Somebody gets a hammer for his birthday. For a week, everything in the house is a nail. With patterns, it is the same. After this chapter, many people write a factory for a class that exists once, and a strategy for a choice that nobody has. The code gets longer, and it does nothing more than before.

## The signs

- An interface with **one** class behind it, and no fake in the tests either
- Names that say how it is built and not what it does: `OrderStrategyFactoryProvider`
- More lines that connect things than lines that do something
- You open five files to follow one call

::: rule A pattern must earn its place
Use a pattern for a problem that you **have**, or that is **clearly coming**. “It is good practice” is not a problem.
:::

## From the problem to the answer

| Your problem | Perhaps | Lighter |
|---|---|---|
| Several ways to do one job | Strategy | A `switch`, or a function |
| When X happens, also do Y and Z | Observer | A direct call, while there is only Y |
| The right class is known only at run time | Factory | `new` in one place |
| A foreign class does not fit | Adapter | Change the class, if it is yours |
| Something around each call | Decorator | Two lines in the method, if it is one method |
| Queries with a rule that must hold each time | Repository | Use the `DbContext` directly, if there is no such rule |
| An object with many optional parts | Builder | `new Order { Express = true }` |

Read the table from left to right. Begin with the right column, and move to the middle when it hurts.

{{sim earn}}

## We ask it about TaskFlow

| Piece | Earned? |
|---|---|
| Channels (strategy) | Yes. Two exist, a third is wanted, and each user chooses |
| Wrapper for trying again | Yes. It is a requirement, and the adapter stays simple |
| Observer | Just about. There is one observer, but two doors announce, and more reactions are likely |

If in a year there is still only one observer, we can replace it by a direct call. This is a refactoring too, only in the other direction.

## Shapes of failure

There are names for bad solutions as well. They are called *anti-patterns*:

- **God object:** one class that knows and does everything
- **Golden hammer:** the favorite tool, for each problem
- **Lava flow:** old layers that nobody needs and nobody dares to remove
- **Service locator:** a class gets what it needs from a global place, and its constructor does not tell you

::: example The good way to a pattern
Write the simple version. The third case comes, the `switch` gets long, and a test is hard to write. *Now* refactor toward the pattern. Joshua Kerievsky has written a whole book about this way, *Refactoring to Patterns*.
:::

::: why
Is it not cheaper to build it properly from the beginning? If you knew the future, yes. But most guesses about later wishes are wrong. Then you have the price of the pattern, and the new wish does not fit into it. Changing simple code is easy. Changing the wrong abstraction is hard.
:::

::: mistakes
- **Patterns to impress others.** Good code impresses because there is so little of it.
- **The opposite: never any patterns.** The tenth copy of a `switch` is also a sign.
:::

## Quick check

{{ask ch10-10}}

## Explain it yourself

{{tell ch10-10}}
