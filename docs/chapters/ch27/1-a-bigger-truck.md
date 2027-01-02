---
chapter: 27
lesson: 1
needs:
  - "26.3 the narrowest place"
---

# A bigger truck, or a second one?

Your delivery service is doing well. The truck is full, each day. You can buy a bigger one. Nothing else changes: the same driver, the same list, the same routes. Or you buy a second one. Now there are two drivers, and somebody has to decide who delivers what. But if one of them breaks down, the other one is still driving.

## Two directions

| | A larger computer (*scaling up*) | More computers (*scaling out*) |
|---|---|---|
| What you have to change in the program | Nothing | Possibly a lot |
| If one breaks down | Everything stands still | The others go on working |
| The limit | The largest computer that you can buy | Hardly any |
| To operate | As before | More parts, more things that can go wrong |

::: rule Scalability
A system is **scalable** if it can handle more work by being given more computers or larger ones, and the answers **stay quick**.
:::

This is something other than “fast” (Chapter 26). A program can be fast for one person, and collapse with a hundred.

## More of what?

“What if we grow?” Ask back: in which direction?

- **More people** at the same time
- **More data** for each one (Maya and her 2,000 tasks)
- **More places** in the world
- **More** of them **at once**: everybody comes at 9 o’clock

Each one hurts in a different place. Ten times as many people with few tasks are no problem for the list of TaskFlow. Ten times as many tasks for Maya are one, and a second computer does not help there at all.

{{sim trucks}}

::: example First the easy one
A larger computer costs money. The work of making a program fit for several copies costs weeks, and then a little each day. So for most programs, the larger computer is the better *first* step. One ordinary server with some fast processors can serve an astonishing number of people. Many a company with hundreds of thousands of customers runs on fewer computers than you would guess.
:::

::: why
Then why does everybody talk about thousands of servers? Because the companies that need them are the ones that write about it. What is right for a billion users is usually wrong for a thousand. If you copy their solution, you get their complexity, but not their problem. And they have whole departments for it.
:::

::: mistakes
- **Building for a million users**, and having forty.
- **Buying computers before you have measured** what is narrow.
- **Forgetting the second advantage:** two copies also help if one of them fails. This may be the better reason.
:::

## Quick check

{{ask ch27-1}}

## Explain it yourself

{{tell ch27-1}}
