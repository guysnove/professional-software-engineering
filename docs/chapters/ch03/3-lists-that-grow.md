---
chapter: 3
lesson: 3
needs:
  - "3.2 an array has a fixed size, and inserting moves items"
---

# Lists that grow

You have called `Add` on a `List<T>` many times, and there was always room. How can that be, if the size of an array never changes? The answer is a small trick that you have probably used when moving to a new home: take a place that is larger than you need today.

## An array with free room

::: rule List
A `List<T>` keeps its items in an array that has some free room at the end. When the array is full, the list takes an array of twice the size and copies all items.
:::

A list has two numbers. **Count** says how many items you have added. **Capacity** says how many places the array inside has. Here is a real list of .NET, watched while it grows:

{{code 03/Growing/Program.cs 1-13}}

{{output growing}}

An empty list has no array at all. The first `Add` takes 4 places. After that, the capacity doubles: 8, 16, 32, 64.

## Why twice the size?

It seems wasteful. Why not add one place each time? Compare the two.

{{sim growing}}

With one new place each time, every `Add` must copy everything. For 1,000 items, that is about half a million copies. With doubling, it is about 1,000 copies in total, so about one for each item.

So `Add` is O(1) **on average**. Most calls write one item. Now and then, one call copies them all.

::: example Count the copies for 8 items
**Doubling, starting with 4 places:** the fifth `Add` copies 4 items. The others copy nothing. Total: 4.

**One place at a time:** the second `Add` copies 1 item, the third copies 2, and so on, up to 7 for the eighth. Total: 1 + 2 + 3 + 4 + 5 + 6 + 7 = 28.
:::

## Build your own

Here is a small list, made for names only. It has the same parts as the real one.

{{code 03/MyList/Program.cs 13-48}}

Lines 33 to 40 insert an item. The loop in line 37 starts at the end, as in the last lesson. Lines 42 to 47 are the whole secret: a larger array, a copy, and then the list uses the new one.

{{code 03/MyList/Program.cs 1-8}}

{{output mylist}}

## What is quick, and what is slow?

| Operation | Cost | Why |
|---|---|---|
| Read or write by index | O(1) | One jump |
| `Add` at the end | O(1) on average | There is usually room |
| `RemoveAt` at the end | O(1) | Nothing has to move |
| `Insert` or `RemoveAt` at the front | O(n) | Everything after it moves |
| `Contains`, `IndexOf`, `Find` | O(n) | It looks at one item after the other |

The last line is easy to forget. A list is good at keeping things in order. It is not good at answering “is this in here?” many times.

::: why
If you know that 10,000 items will come, you can say so: `new List<Order>(10_000)`. Then the list takes the room once and does not have to copy while it fills. The result is the same. You only save some work.
:::

::: mistakes
- **Removing items inside a `foreach` over the same list.** .NET stops with the message “Collection was modified; enumeration operation may not execute.” Use `RemoveAll` with a condition.
- **Calling `Contains` on a large list inside a loop.** That is a loop inside a loop. Lesson 8 shows a better way.
- **Removing many items from the front, one by one.** Each time, all the others move.
:::

## Quick check

{{ask ch3-3}}

## Explain it yourself

{{tell ch3-3}}
