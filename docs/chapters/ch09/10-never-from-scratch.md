---
chapter: 9
lesson: 10
needs:
  - "9.1 old code knows things"
  - "9.6 the old and the new way side by side"
---

# Case study: starting again from nothing

At the end of the 1990s, two companies fought over the browser, the program with which people look at web pages. One of them, Netscape, looked at its own code and found it terrible. So it decided to throw most of it away and to write it again. More than three years lay between two large versions.

## What happened

Netscape’s browser 4.0 had come out in 1997. The next one was called 6, and it reached its first public test version in April 2000. The finished version followed in November. There was no version 5, only small updates of version 4. The rival, Microsoft’s Internet Explorer, did not wait, and Netscape lost most of its users in these years.

In April 2000, in the days of that first test version, Joel Spolsky wrote an essay about it with the title *Things You Should Never Do, Part I*. He called it the worst strategic mistake that a software company can make.

## His reasons

1. **Reading code is harder than writing it.** So old code nearly always looks worse to us than it is.
2. **The ugly parts are often repairs.** The strange check in the middle was written because of a real customer with a real problem.
3. **If you throw it away, you throw away this knowledge.** You will learn it again, one complaint after the other.
4. **While you rewrite, hardly anything new comes out.**
5. **The new code is not better, only younger.** It has not met any users yet.

Think of our parcels. A rewrite would have treated `half` and the negative weight differently. Nobody would have decided it. It would just have happened.

{{sim rewrite}}

## The other half of the story

To be fair: the new code did not disappear. It became the Mozilla project, and in 2004 the browser Firefox came out of it. So a rewrite can lead to something good. But by then, Netscape itself had lost its users.

::: idea The question is the price
Do not ask “would a new version be nicer?”. It would. Ask “can we live for two years without a new version, and is there no cheaper way?”.
:::

## The cheaper way

There is a tree that grows around another one. Year after year it gets larger, until one day the old tree inside is gone. Martin Fowler named a way of working after it.

::: rule Strangler fig
**Strangler fig:** put a door in front of the old program. Behind it, replace one part after the other by new code. Each part goes to the users as soon as it is ready. When nothing asks the old program any more, you delete it.
:::

You know all the tools already: the net (9.2), the door that asks the new code (9.6), and small steps. In the end, everything is new. But there was not a single day on which nothing worked.

::: example Could it still be right to start again?
Sometimes. The program is small, and its behavior is written down in tests. Or its base is dead: no updates, and nobody who knows it. Or it was an experiment that was meant to be thrown away.

For the program that brings in the money each day, it is rarely right.
:::

::: why
Why is the wish to start again so strong? Because we compare the old code, with all its scars, with an *idea* of the new code. The idea has no scars yet. Compare it with the code that you will really have in two years, with the same special cases inside.
:::

::: mistakes
- **“We only need three months.”** For the main path, perhaps. The special cases take the rest.
- **Keeping two versions alive.** Each repair has to be made twice.
- **Beginning with the most beautiful part.** Begin with the part that costs the most interest.
:::

## Quick check

{{ask ch9-10}}

## Explain it yourself

{{tell ch9-10}}

## Sources

- Joel Spolsky, [Things You Should Never Do, Part I](https://www.joelonsoftware.com/2000/04/06/things-you-should-never-do-part-i/), April 6, 2000.
- Martin Fowler, [Strangler Fig](https://martinfowler.com/bliki/StranglerFigApplication.html).
- Martin Fowler, [Technical Debt Quadrant](https://martinfowler.com/bliki/TechnicalDebtQuadrant.html) (for lesson 8).
