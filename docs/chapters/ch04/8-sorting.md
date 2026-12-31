---
chapter: 4
lesson: 8
needs:
  - "4.1 recursion"
  - "4.7 cutting the data in half"
---

# Sorting

Take a pile of exam papers and put them in the order of the names. How do you do it? Some people pick up one paper after the other and put it into the right place. Others make small piles first and then join them. Both ways work, but for 1,000 papers one of them is far quicker.

## One at a time: insertion sort

::: rule Insertion sort
**Insertion sort** keeps the left part sorted. It takes the next item and moves it left until it is in its place.
:::

This is how many people sort cards in their hand. For a few items, or for items that are nearly sorted, it is very quick. In the worst case, each item passes all the others. That is O(n²): double the items, four times the work.

## Join sorted piles: merge sort

Joining two *sorted* piles is easy. Look at the two top papers, take the smaller one, and repeat.

::: rule Merge sort
**Merge sort** cuts the items in half, sorts each half in the same way, and merges the two sorted halves. A single item is already sorted.
:::

{{sim sorts}}

{{code 04/Sorting/Program.cs 17-31}}

Line 19 is the base case, and line 21 calls the method twice. The loop does the merging.

There are only a few levels: 1,000,000 items can be cut in half 20 times. On each level, all items are merged once. So the work is about n × log n, written **O(n log n)**.

{{output sorting}}

| Items | Insertion sort | Merge sort | `Array.Sort` |
|---|---|---|---|
| 10,000 | 14.5 ms | 5.4 ms | 4.9 ms |
| 40,000 | 287.7 ms | 10.6 ms | 7.2 ms |

These are times from one run on one computer. Look at the first column: four times as many items took about 20 times as long.

## What .NET does

`Array.Sort` and `List<T>.Sort` mix three methods. They start with **quicksort**, which picks one value and puts the smaller ones to its left and the larger ones to its right. If that goes badly, they change to a sort with a heap. For small pieces, they use insertion sort.

So do not write your own sort for real work. Write one once, in order to understand it.

## What happens to equal items?

Here are 40 tasks, numbered in the order in which they were added. There are only three different days. We sort them by day and look at the tasks of the first day:

{{code 04/Stable/Program.cs 4-6}}

{{output stable}}

::: rule Stable sort
A sort is **stable** if equal items keep the order that they had before.
:::

`OrderBy` is stable. `Array.Sort` and `List<T>.Sort` are not.

::: example A table that jumps
A user sorts the task list by date, and then by priority. She expects the tasks with the same priority to be still in the order of their dates. With a stable sort, they are. With `Array.Sort`, they may be mixed up, and she thinks that the program is broken.
:::

If the order of equal items matters, you can also say it clearly:

```csharp
var sorted = tasks.OrderBy(t => t.Due).ThenBy(t => t.Title);
```

::: why
Why does merge sort need `<=` in line 27 and not `<`? When both top items are equal, it takes the one from the left half, which came first. With `<`, it would take the right one, and the sort would not be stable any more.
:::

::: mistakes
- **`OrderBy` twice when you want two rules.** The second one takes over. Use `ThenBy` for the second rule.
- **Sorting in a loop after each new item.** Add all, then sort once.
- **Expecting `OrderBy` to change the list.** It gives back a new sequence. `list.Sort()` changes the list itself.
:::

## Quick check

{{ask ch4-8}}

## Explain it yourself

{{tell ch4-8}}
