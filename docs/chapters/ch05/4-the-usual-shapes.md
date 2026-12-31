---
chapter: 5
lesson: 4
needs:
  - "5.3 Big O"
  - "4.8 merge sort"
  - "4.2 a method that calls itself twice"
---

# The usual shapes

Most programs that you will read belong to one of six families. When you know the family, you know the future of the program. So it is worth meeting each one once and remembering one example.

## Six families

| Family | A typical example | For a million items |
|---|---|---|
| **O(1)** | Read `items[i]`, look into a dictionary (on average) | 1 step |
| **O(log n)** | Binary search, a balanced tree | about 20 steps |
| **O(n)** | Find the largest value, add up, search in an unsorted list | 1 million |
| **O(n log n)** | Good sorting | about 20 million |
| **O(n²)** | Compare all with all | 1 trillion |
| **O(2ⁿ)** | Try each possible selection | hopeless |

If one step takes a billionth of a second, the third row takes a thousandth of a second. The fifth takes about 17 minutes.

{{sim howlong}}

## The logarithm

The word scares many people, and it does not have to. log₂ n answers one question: **how often can I cut n in half until 1 is left?**

16 → 8 → 4 → 2 → 1 are four cuts, so log₂ 16 = 4.

Three values are enough for daily life: log₂ of a **thousand** is about **10**, of a **million** about **20**, of a **billion** about **30**.

## The family to stay away from

You have 30 songs and want to fill exactly 60 minutes. Try each selection: each song is in or out. That makes 2 × 2 × 2 … thirty times, about a billion selections. With 31 songs, it is twice as many. That is **O(2ⁿ)**, *exponential* growth.

Still worse is trying each *order*. A driver visits 20 cities. There are more than two quintillion different orders. That is a 2 with 18 zeros.

::: idea What can you do then?
Use the plan “keep the small answers” if small problems repeat (4.9). Leave out selections that cannot lead to a solution. Or accept a *good* answer in place of the best one. Route planners for many stops do that.
:::

::: example Sorting has a floor
Can somebody invent a sort that needs only n steps? If it works by *comparing* items, no. It has been proved that such a sort needs about n log n comparisons in the worst case. So merge sort is as good as it gets, up to a constant factor.
:::

::: mistakes
- **“n log n is nearly n².”** For a million items, it is 20 million against a trillion.
- **“A faster computer will solve it.”** For O(2ⁿ), a computer that is twice as fast can handle *one* item more in the same time.
- **Trying to be better than O(n) when you must look at each item.** To add up n numbers, you have to read n numbers.
:::

## Quick check

{{ask ch5-4}}

## Explain it yourself

{{tell ch5-4}}
