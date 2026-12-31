---
chapter: 5
lesson: 3
needs:
  - "5.2 counting steps"
---

# Big O

Two friends describe their ways to work. One says: “If I moved twice as far away, I would need twice as long.” The other works from home: “It would make no difference.” Neither of them named a time, but you know the important thing about both. Big O does this for programs.

## What it says

::: rule Big O
**Big O** describes how the work of a program grows when the input grows. It keeps the part that grows fastest and leaves out constant factors.
:::

| Written | Said | If n doubles, the work… |
|---|---|---|
| O(1) | “constant” | stays the same |
| O(log n) | “log n” | grows by one step or so |
| O(n) | “linear” | doubles |
| O(n log n) | “n log n” | a bit more than doubles |
| O(n²) | “quadratic” | becomes four times as much |

With this you can look ahead. An O(n²) method takes 1 second for 10,000 rows. For 20,000 it takes about 4 seconds, and for 100,000 about 100 seconds. You know this without trying.

## Two rules

Suppose you counted the steps exactly and got 3n² + 5n + 20.

**Keep the part that grows fastest.** For n = 10,000, the first part is 300 million, the second is 50,000 and the third is 20. The last two do not matter.

**Leave out the constant factor.** 3n² and n² both become four times as large when n doubles. So the 3 says nothing about the growth.

What is left is **O(n²)**.

{{sim dominant}}

::: example Four small cases
- 5n + 200 is **O(n)**.
- n² + 1,000n is **O(n²)**. For n below 1,000, the second part is larger. But for large n, the square wins.
- 1,000 steps, whatever n is: **O(1)**.
- Compare each of `a` customers with each of `b` cities: **O(a × b)**. These are two different sizes, so they get two letters.
:::

## What it does not say

1. **O(1) is not the same as fast.** One call over a slow network is O(1). It just does not get slower with more data.
2. **Big O gives no seconds.** For seconds, you must measure.
3. **The better Big O does not win for each n.** For ten items, a simple loop can beat a clever method.

::: why
Strictly speaking, Big O is an *upper limit*: “it grows no faster than this”. So a linear method is also O(n²), just as a person of 20 years is also “under 100”. In daily work, people name the closest limit that they know. This book does the same.
:::

::: mistakes
- **Writing O(2n) or O(n/2).** Leave out the constant: O(n).
- **Using n for two different things.** Give each size its own letter.
- **“O(n²) is forbidden.”** For 12 months it is fine. Ask how large n can get.
:::

## Quick check

{{ask ch5-3}}

## Explain it yourself

{{tell ch5-3}}
