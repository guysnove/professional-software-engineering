---
chapter: 3
lesson: 6
needs:
  - "3.5 a stack takes the newest item first"
  - "3.2 inserting at the front of an array is slow"
---

# Queues

A shop has e-mails to send: one for Ana, one for Ben, one for Chloe. A small worker program sends them one after the other. Which one comes first? With a stack, it would be Chloe’s, and on a busy day Ana’s might wait forever. People who wait in line expect something else.

## First in, first out

::: rule Queue
A **queue** adds items at the back (**enqueue**) and takes them from the front (**dequeue**). The first item that went in is the first one that comes out.
:::

Queues are used whenever work should be done in the order of arrival: print jobs, messages, background tasks, orders.

## How can both ends be quick?

With a list, adding at the end is quick. But taking from the front means that all other items move one place. For 100,000 waiting jobs, that is a lot of moving for each job.

The trick: let the items stay where they are, and move the *front* instead. When a position reaches the end of the array, it goes back to place 0. The array works like a circle.

{{sim ring}}

{{code 03/Ring/Program.cs 12-34}}

Look at line 22. The sign `%` gives the remainder of a division. In an array with 3 places, after place 2 comes (2 + 1) % 3 = 0. So the position goes around by itself.

{{code 03/Ring/Program.cs 1-7}}

{{output ring}}

::: example Trace the three places
| Step | Place 0 | Place 1 | Place 2 | Front | Next free |
|---|---|---|---|---|---|
| Add A, B, C | A | B | C | 0 | 0 |
| Take one: A | – | B | C | 1 | 0 |
| Add D | **D** | B | C | 1 | 1 |
| Take one: B | D | – | C | 2 | 1 |
| Take one: C | D | – | – | 0 | 1 |
| Take one: D | – | – | – | 1 | 1 |

D came last and is in place 0. Still, it leaves last.
:::

Our small queue refuses a fourth item. .NET’s `Queue<T>` uses the same circle, and it takes a larger array when it is full. Then it copies the items in the order of the queue, starting at the front.

## Queues in .NET and in large systems

- `Queue<T>` has `Enqueue`, `Dequeue`, `Peek` and `TryDequeue`.
- `PriorityQueue<TElement, TPriority>` takes the most urgent item first. Chapter 4 shows how.
- `Channel<T>` and `ConcurrentQueue<T>` are made for several threads at the same time. You will use them in Chapter 16.
- Large systems send messages between servers through queues. You will meet them in Chapter 28.

::: why
Why not use two arrays, or a linked list? Both can work. A circle in one array needs little memory, keeps the items close together, and takes no new memory while it runs. That is why it is a common choice.
:::

::: mistakes
- **`list.RemoveAt(0)` as a queue.** It gives the right answer, but each call moves all other items.
- **Testing the queue only before it goes around.** The mistakes hide at the place where the position jumps back to 0.
- **A queue that only grows.** If jobs arrive faster than they are done, it gets longer and longer. Decide what should happen then.
:::

## Quick check

{{ask ch3-6}}

## Explain it yourself

{{tell ch3-6}}
