---
chapter: 12
lesson: 10
needs:
  - "12.9 as much as it needs"
  - "11.10 teams behind interfaces"
---

# Case study: walls in one house

Shopify is a system with which people open online shops. It is one of the largest programs written in the language Ruby: about 2.8 million lines. More than a thousand developers have worked on it. At some point, it became hard to change. Small changes made tests fail that had nothing to do with them.

## The obvious answer

At that time, many companies cut large programs into small ones that talk through the network. They are called *microservices*. Shopify thought about it, and decided against it. Why?

Imagine that two parts are tangled: each one reaches into the other in a hundred places. If you put a network between them, they are still tangled. But now each of the hundred places is slower and can fail.

::: idea First untangle, then separate
A network does not make good borders. It only makes bad borders more expensive.
:::

## Walls in place of houses

::: rule Modular monolith
A **monolith** is one program that is built and released as a whole. It is **modular** if there are strong walls inside: each module has a small door, and its data belongs to it alone.
:::

This is what Shopify built. Kirsten Westeinde described it in 2019:

1. The code had been sorted by technology: models here, pages there. They sorted it by **business**: orders, shipping, billing.
2. They wrote all classes into a large table, about 6,000, and decided for each one where it belongs.
3. A program moved the files, in one large step.
4. Each part got a public interface, and owns its data.
5. A tool looks for calls that go past the door.

Do you recognize the steps? Write down, move, let a tool check. TaskFlow did the same with about 100 files.

{{sim tangles}}

## Lessons

- **A border exists only if something checks it.** Shopify’s tools and our two test classes do the same job.
- **One house is not a shame.** One program is easier to test, to release and to understand than twenty.
- **The walls keep the door open.** If a module must really become a program of its own one day, its border is there already.

::: example What the move cost
Moving thousands of files at once is a large interruption. All who had open work had to adapt it. They named the price, and chose a moment for it. A clear plan for one day was cheaper than half a year of “a little bit everywhere”.
:::

::: why
So are microservices a mistake? No. If many teams must release on their own, or if one part needs a hundred computers and the others need one, they are a good answer. But these are reasons of *organization and load*. “Our code is untidy” is not one of them. Chapter 28 comes back to this.
:::

::: mistakes
- **Monolith as an insult.** What is bad is the tangle, and not the number of programs.
- **Modules that read each other’s tables.** Then the wall has a hole in the cellar, and nobody sees it in the code.
:::

## Quick check

{{ask ch12-10}}

## Explain it yourself

{{tell ch12-10}}

## Sources

- Kirsten Westeinde, [Deconstructing the Monolith](https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity), Shopify Engineering, 2019.
- Shopify Engineering, [Under Deconstruction: The State of Shopify’s Monolith](https://shopify.engineering/shopify-monolith).
