---
chapter: 9
lesson: 8
needs:
  - "1.8 technical debt"
  - "6.8 what comes first"
---

# Debt and interest

You borrow 1,000 dollars. This is not bad in itself. Perhaps you need a bicycle to get to work. But each month you pay interest, until you give the money back. Somebody who does not know how much he owes, or to whom, will be in trouble one day. With code, it is the same, only that nobody sends you a bill.

## Two numbers

::: rule Repair and interest
The **repair** is what it costs to pay a technical debt back now. The **interest** is what it costs you in each change, as long as you leave it.
:::

The picture of debt comes from Ward Cunningham, who used it in 1992. The interest is the more important number. An ugly method that has not been touched for five years costs nothing. A rule in two places that changes each month costs you each month.

{{sim payback}}

## Where is it?

- **Which files change most often?** Git knows it: `git log --name-only` lists them.
- **Where do mistakes come up again and again?**
- **What do people not want to touch?** Ask them.
- **What makes each estimate longer?** “It touches shipping, so add two days.” These two days are the interest.

Code that is complicated **and** changes often is called a *hotspot*. Look there first.

## Good debt, bad debt

Debt is not always a mistake. Martin Fowler asks two questions: did you know it, and was it sensible?

| | Sensible | Careless |
|---|---|---|
| **You knew it** | “We release now, and we clean up in March. It is written down.” | “We have no time for design.” |
| **You did not know** | “*Now* we know how we should have done it.” | “What is a layer?” |

The lower left one cannot be avoided. You learn the right design by building the first one. BrightCart, the shop from Chapter 1, had debts of several kinds, and nobody had written them down.

## Pay, plan, or accept

| | The repair is small | The repair is large |
|---|---|---|
| **High interest** | Pay now | Plan it, in small steps, before a feature that needs it |
| **Low interest** | When you are there anyway | Accept it, and write down why |

::: example Tell it in days, not in code terms
“The shipping module has a high complexity and duplicated conditionals.” The boss nods and thinks about something else.

“Each change of a price takes two days, and one in two causes a complaint. The repair takes four days. We plan six price changes this year.” Now she can decide.
:::

## A list of debts

TaskFlow has such a list now. It is a text file next to the code:

{{code taskflow-ch09/docs/tech-debt.md 6-12}}

The last one is crossed out, because we paid it in this chapter. Accepted debts are listed too, with the reason. And questions about the behavior stand apart, so that nobody “repairs” them by mistake.

::: why
Should you not simply keep the code free of debt? Nobody can. The world changes, and what was right becomes debt while you sleep. And time that goes into polishing a file that nobody opens is missing elsewhere. The aim is to know your debts and to decide.
:::

::: mistakes
- **“Everything here is technical debt.”** Then the word means nothing. Name the place, the interest and the repair.
- **A week of cleaning each year.** Small payments with each feature work better.
- **Debt that only the developers know about.** Then nobody plans time for it.
:::

## Quick check

{{ask ch9-8}}

## Explain it yourself

{{tell ch9-8}}
