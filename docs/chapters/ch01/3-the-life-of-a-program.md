---
chapter: 1
lesson: 3
needs:
  - "1.2 the four core qualities"
---

# The life of a program

When a team publishes the first version of a program, it can feel like the finish line. For a program that people like, it is closer to the start. Users ask for changes, laws change, libraries get old, and somebody has to answer the phone when it breaks.

## Eight kinds of work

Companies draw the picture in different ways, but you will find the same kinds of work in most of them.

::: rule Software development life cycle
The **software development life cycle** is the work that a program goes through: understand, design, build, verify, release, operate, maintain and learn. Then the next round starts.
:::

{{fig 01-loop | Eight boxes in a ring, joined by arrows: understand, design, build, verify, release, operate, maintain, learn, and back to understand. | The life of a program is a loop. It ends when the program is switched off for good.}}

| Work | The question behind it |
|---|---|
| **Understand** | Which problem do we solve, and for whom? |
| **Design** | Which solutions are possible? Which one do we choose, and why? |
| **Build** | Write the code and its tests. |
| **Verify** | Does it do what was agreed? Did somebody else look at it? |
| **Release** | Give it to the users. |
| **Operate** | Keep it running, watch it, and help people. |
| **Maintain** | Repair it, adapt it and improve it. |
| **Learn** | What did this round teach us? |

## One long round or many short ones?

A team can go around the loop once, slowly. This plan is often called **waterfall**: months of planning, then months of building, then testing, and the users see the result at the end. It can suit work that is well understood and strictly controlled.

Or the team can go around many times. Each round delivers something small that people can use. This is called **iterative** work. Many teams today work in rounds of one to four weeks. You will compare two well-known ways, Scrum and Kanban, in Chapter 22.

Why does the length of a round matter so much? Because people misunderstand each other, and they notice it only when they see something real.

{{sim rounds}}

Short rounds are not free. Every round needs building, testing and publishing. If people do this by hand, it is slow and tiring. That is why this book spends so many chapters on automatic tests (Chapters 17 to 19) and automatic publishing (Chapter 24).

## A lot of the work comes later

Here is a fact that surprises many new developers. For programs that stay in use for years, a large part of the total cost comes *after* the first release. Robert Glass collected studies in his book *Facts and Fallacies of Software Engineering*. He reports that maintenance typically takes 40 to 80 percent of the cost of software.

Read this number with care. It is an estimate from older studies, and it depends on what you count. A game that is sold once is different from a bank system that runs for 30 years. But the direction is clear enough to change how you work.

::: why
Someone writes a line of code once. If the program lives, people then read that line again and again: to find a bug, to add a feature, to check whether a change is safe. Code that is easy to read saves a little time at each of those moments. So clear code usually pays off, even when clever code is quicker to write today.
:::

::: example One minute now, or one hour later
A developer names a variable `d2`, because it is quick to type. Six months later, a colleague needs to know what it means. She reads three files, asks two people, and finds out that it is the discount for large orders.

The name `largeOrderDiscount` would have cost a few seconds more, once.
:::

::: mistakes
- **“We will clean it up after the release.”** After the release comes the next wish. If you want time for it, plan it and write it down.
- **“The loop means that we do not need a plan.”** Each short round has its own small plan, design and check.
- **“Waterfall is always wrong.”** It is a poor fit when you expect to learn a lot on the way. Some work is well known and must be approved in fixed steps.
:::

## Quick check

{{ask ch1-3}}

## Explain it yourself

{{tell ch1-3}}

## Sources

- Robert L. Glass, *Facts and Fallacies of Software Engineering* (Addison-Wesley, 2002), fact 41.
