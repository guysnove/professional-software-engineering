---
chapter: 5
lesson: 6
needs:
  - "5.3 Big O"
  - "4.2 each open call needs room on the stack"
---

# Memory counts too

You want to turn a row of 100 books around, so that the last one is first. You can take a second shelf and put them there in the new order. Or you can swap the first with the last, the second with the one before the last, and so on. That takes no second shelf. Both ways are right, and the difference is room.

## Extra room

::: rule Space complexity
The **space complexity** of a method says how much *extra* memory it needs when the input grows. The input itself does not count.
:::

{{code 05/Space/Program.cs 13-23}}

The first method keeps two positions, whatever the size is: **O(1)** extra room. The second one makes a second array: **O(n)**. On a 64-bit computer, .NET needed this much:

{{output space}}

One million numbers of 4 bytes, plus a few bytes for the array itself.

Two kinds of memory are easy to miss. A **recursive** method that goes n levels deep has n open calls on the stack. That is O(n), although no array is in sight. And a **`HashSet`** needs far more than its numbers: for 100,000 numbers of 4 bytes, we measured about 1.7 million bytes.

## Buying time with memory

Many tricks of the last chapters follow the same pattern:

| We remember… | …and save |
|---|---|
| The addresses that we have seen, in a set | Reading the list again and again |
| The answers of Fibonacci | Calculating them again |
| The words of all tasks, in an index | Searching all titles |
| A page that was built a minute ago, in a cache | Building it again |

{{sim tradeoff}}

::: example Is any number in the list twice?
| Method | Time | Extra room |
|---|---|---|
| Compare each pair | O(n²) | O(1) |
| Sort the list itself, then compare neighbors | O(n log n) | little, but the order of the list is changed |
| Remember each number in a set | O(n) | O(n) |

Usually the set is right. On a tiny device with a huge list, it may be the second one.
:::

::: why
Memory is often cheaper than time, but not always. A server handles many requests at once, and each of them may take its own copy. 200 requests with a copy of 50 megabytes each need 10 gigabytes.
:::

::: mistakes
- **Forgetting who needs the old order.** Turning a list around *in place* changes it for everybody who uses it.
- **Loading a whole file, when you need one line at a time.** `File.ReadLines` gives you the lines one by one.
- **A memory that only grows.** Decide what is thrown out, and when.
:::

## Quick check

{{ask ch5-6}}

## Explain it yourself

{{tell ch5-6}}
