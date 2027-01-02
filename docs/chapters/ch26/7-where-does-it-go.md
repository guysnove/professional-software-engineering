---
chapter: 26
lesson: 7
needs:
  - "26.3 what the processor does"
  - "26.5 what is it a part of"
---

# Where does the time go?

At the end of the month, the money is gone. “We spend too much on coffee!” Do you? Write everything down for a week. Then it turns out: coffee, 12. And 80 for a subscription that nobody has used since spring.

## Do not guess

Everybody has a feeling about where his program is slow. And this feeling is wrong astonishingly often, also for people with a lot of experience. So write it down for a while, or let it be written down:

| Tool | What it does | When |
|---|---|---|
| A look at the log | How many questions to the database, and how long? | Always first. It is free |
| `dotnet-counters` | Live numbers: processor, memory, cleaning up | For a first impression, also on the real server |
| `dotnet-trace` | Looks many times a second at what the program is doing right now | If you want to know **which method** |
| *Profiler* in your editor | The same, with pictures | When you have time and the code at hand |

::: rule First look, then touch
Before you change anything, you can say in one sentence **where** the time goes, and how you know it.
:::

## The list of TaskFlow

Five users, 2,000 tasks. We looked at it for ten seconds with `dotnet-counters`:

| | |
|---|---|
| Processor | 1.8 of 2. So it is at its limit |
| New objects | 547 million bytes **per second**. With 22 pages a second, that is about 25 MB for **one** page |
| Cleaning up (*garbage collection*) | During 14 percent of the time, everything stood still because of it |

And the database? We took its largest question and asked it directly: about 15 milliseconds. But the whole page takes 70.

So: it does not wait. It **works**. It builds millions of objects, and throws them away at once. What for? We will see this in lesson 9.

{{sim wheretime}}

::: example Two kinds of slow
Remember the table from lesson 3. If the processor is at its limit, you look for **too much work**. If it is bored, you look for **whom it is waiting**. This one question divides all causes into two halves, and it takes ten seconds to answer. Ask it first. Whoever looks for waiting in a program that is working can search for days.
:::

::: why
How does such a tool find out which method it is? It does something very simple: a few hundred times a second, it stops the program for a moment and writes down where it is right now. If the same method is there in 40 of 100 pictures, about 40 percent of the time goes there. This is like calling somebody at random times and asking, “What are you doing right now?” After fifty calls, you know his day quite well.
:::

::: mistakes
- **Looking at a program in which nobody is doing anything.** Put some load on it meanwhile.
- **Starting with the most complicated tool.**
- **Measuring `Debug`.** The time goes somewhere else there.
:::

## Quick check

{{ask ch26-7}}

## Explain it yourself

{{tell ch26-7}}
