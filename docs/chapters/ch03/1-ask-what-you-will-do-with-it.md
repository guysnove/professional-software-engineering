---
chapter: 3
lesson: 1
needs:
  - "2.6 one algorithm can need far less work than another"
  - "C# 9 how to use lists and dictionaries"
---

# Ask what you will do with it

Where do you keep your keys? Probably on a hook next to the door. Where do you keep old letters? In a box, sorted by year. You arrange things in the way that makes your most common question easy. Programs do the same with data.

## Data structures

::: rule Data structure
A **data structure** is a way of arranging data in memory, so that certain operations are quick and simple.
:::

The important word is *operations*. So do not start with “which structure?”. Start with “what will my program do with this data?”.

| Operation | The question | Example |
|---|---|---|
| **By position** | What is item number 3? | The third task on the page |
| **Search** | Is this value in here, and where? | A title with a certain word |
| **By key** | What belongs to this key? | The task with the number 4217 |
| **Insert, remove** | Where do things come and go: at the end, at the start, in the middle? | A new task |
| **In order of arrival** | Which is the newest, or the oldest? | Undo, a line of waiting jobs |

Every structure makes some of these quick and others slow. None is best for everything.

{{sim which}}

## A picture of memory

You can think of memory as a very long row of numbered cells. The number of a cell is its **address**.

{{fig 03-memory | A row of ten memory cells with the addresses 1000 to 1036 in steps of four. The cells 1000 to 1012 hold the numbers 7, 3, 9 and 4. | Four numbers next to each other. Each `int` needs 4 bytes, so the addresses go up in steps of 4.}}

Two facts are enough for this chapter:

1. **The computer can jump to any address.** It does not have to walk along the row. Reading the cell 1008 needs no more steps than reading the cell 1000.
2. **It fetches neighbors together.** A processor usually fetches a small block of cells at once, often 64 bytes, and keeps it in a small and very fast memory. So reading neighbors one after another is quicker than jumping around.

Objects are different from numbers. A `List<int>` holds the numbers themselves. A `List<TaskItem>` holds **references**: the addresses of the task objects, which live somewhere else. If you copy such a list, you copy the addresses. Both lists then point to the *same* tasks.

## Three words for cost

Chapter 5 is all about measuring growth. Until then, three phrases will do:

| Phrase | Said as | Meaning |
|---|---|---|
| **O(1)** | “constant” | The work stays about the same, however much data there is |
| **O(n)** | “linear” | Twice as much data means about twice as much work |
| **O(1) on average** | “usually constant” | Mostly quick, but now and then a single step takes long |

::: example The task with the number 4217
Tasks are deleted from time to time, so there are gaps in the numbers. Task 4217 is *not* at position 4217.

So this is not “by position”. It is “by key”. That one difference will lead you to a dictionary.
:::

::: mistakes
- **Choosing by habit.** A list is a good start, but ask the question first.
- **Asking “which structure is the fastest?”.** The fastest at *what*?
- **Taking a number for a position.** An id is a key, even if it looks like a position.
:::

## Quick check

{{ask ch3-1}}

## Explain it yourself

{{tell ch3-1}}
