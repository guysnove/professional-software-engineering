---
chapter: 11
lesson: 10
needs:
  - "11.6 cut by decisions"
  - "11.9 each design has a price"
---

# Case study: no back doors

Around the year 2002, Amazon had many teams and a large, shared pile of data. A team that needed a number looked it up in the tables of another team. This was quick. But when the other team changed its tables, strange things broke in places that nobody had thought of. Then, it is said, a message came from the very top.

## The message

What we know about it comes from Steve Yegge, who had worked at Amazon and wrote about it in 2011. The original message has not been published. So take the exact words with care. According to him, Jeff Bezos demanded roughly this:

- Each team offers its data and functions through **interfaces**.
- Teams talk to each other **only** through these interfaces, over the network.
- Nobody reads the data of another team directly. No shared memory, and no back doors.
- Each interface is built so that it could be offered to people outside, too.

## You know this already

Lay the two cuts from lesson 6 next to it:

| | The index | The company |
|---|---|---|
| Cut 1 | All modules work on shared data | All teams read all tables |
| Cut 2 | Each module hides how it stores things | Each team hides its tables |
| The door | `ILines` with four members | The interface of the team |

It is the same idea, with teams in place of classes.

## What it brought, and what it cost

{{sim mandate}}

| Gain | Price |
|---|---|
| A team can change its tables without asking anybody | Each call goes through a network: slower, and it can fail |
| Teams can release on their own | An error must be traced through many programs |
| Interfaces for strangers can be sold | Old interfaces must work for years |

The last gain is remarkable. Later, Amazon offered computers and storage to other companies, under the name Amazon Web Services. The habit of building each interface as if for strangers is often named as one of the roots.

::: idea The size decides
Thousands of developers in shared tables: that was more expensive than all the networks. For five people, it would be the other way around.
:::

::: example And TaskFlow?
Should TaskFlow become five programs? No. It has one small team. But we have a small version of the same rule: *the web never uses `Data`*. It costs one test file, and if TaskFlow grows, the border is there already.
:::

::: why
Could the order “please use interfaces” not have been a friendly recommendation? You know the answer from lesson 7. Borders that nobody guards wear away, because the shortcut is quicker *today*. At Amazon, the network became the fence: you cannot go around it by accident.
:::

::: mistakes
- **Copying the solution of a large company without its problem.**
- **Forgetting where a story comes from.** Here, it is one person’s memory. It is plausible, and it was told nine years later.
:::

## Quick check

{{ask ch11-10}}

## Explain it yourself

{{tell ch11-10}}

## Source

- Steve Yegge’s text from 2011, [copy of the University of Washington](https://courses.cs.washington.edu/courses/cse452/22wi/papers/yegge-platform-rant.html).
