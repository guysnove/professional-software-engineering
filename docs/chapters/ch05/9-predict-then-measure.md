---
chapter: 5
lesson: 9
needs:
  - "5.4 the usual shapes"
  - "5.8 how to measure"
---

# Predict, then measure

A measurement shows you *what* happened. Big O tells you *why*, and what will happen next. If you use just one of them, you miss half of the picture. So this lesson does what careful engineers do: say first what you expect, then measure, and then explain the differences.

## One question, six answers

“Is this number in the collection?” Here are six ways to find out. Before you look at the table, write down for each one: how will it grow?

1. A simple loop
2. `items.Any(x => x == wanted)` from LINQ
3. `list.Contains(wanted)`
4. Binary search in sorted data
5. Sort a copy first, then binary search
6. A `HashSet`

**Our prediction:** the first three are O(n). Binary search is O(log n), so nearly flat. Number five is O(n log n), more work than simply looking. The set is O(1) on average, so flat.

## The result

These are average times for one search, measured with BenchmarkDotNet on a small computer:

| Method | 10 numbers | 1,000 numbers | 100,000 numbers |
|---|---|---|---|
| Loop | 2.8 ns | 212 ns | 19,900 ns |
| LINQ `Any` | 9.1 ns | 221 ns | 19,800 ns |
| `list.Contains` | 1.8 ns | 35 ns | 4,100 ns |
| Binary search | 5.4 ns | 9.2 ns | 20 ns |
| Sort, then search | 101 ns | 7,600 ns | 5,400,000 ns |
| `HashSet` | 1.4 ns | 3.4 ns | 1.3 ns |

The prediction was right about the growth. But two things were *not* in it:

- `list.Contains` is about five times as fast as our own loop, although both are O(n). The library compares several numbers with one instruction. **Big O leaves out constant factors.**
- For 10 numbers, there is no real difference between most of them. **Growth matters when there is something to grow.**

## What the table does not show

The set looks unbeatable. But it must be built first. For 100,000 numbers, that took about 2.4 milliseconds. One loop takes about 0.02.

So how many searches do you need before the set pays off? About 2.4 ÷ 0.02 = **120**.

{{sim breakeven}}

## Why a benchmark is not enough

::: rule Use both
Use **analysis** to choose the method: it covers sizes and inputs that you have not tried. Use a **benchmark** to check your choice on a real computer.
:::

We also measured the import from lesson 1 with BenchmarkDotNet. For 10 addresses, the list needed 327 ns and the set 343 ns. Somebody who tests only this size will say: “The list is just as good, and simpler.” For 10 addresses, that is even true. The measurement cannot know that 40,000 addresses will come one day.

::: example Questions to ask before you choose
- How large is n today, and in two years?
- How often does this run: once a night, or on each page?
- Is the data already sorted, or in a database with an index?
- Who chooses the input?
- Will the team understand this code in a year?
:::

::: why
What if prediction and measurement do not agree? Then it gets interesting. Perhaps you missed a hidden loop, or you measured the wrong thing. In both cases you learn something about your program. Do not simply repeat the measurement until it fits.
:::

::: mistakes
- **Measuring one size.** You need at least three to see a shape.
- **Forgetting the preparation.** Sorting and building a set cost time too.
- **A clever structure for one search.** For a single question, the loop wins.
:::

## Quick check

{{ask ch5-9}}

## Explain it yourself

{{tell ch5-9}}
