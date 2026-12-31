---
chapter: 4
lesson: 9
needs:
  - "2.7 taking the largest coin first can go wrong"
  - "4.2 keep an answer and use it again"
  - "4.8 merge sort"
---

# Four plans behind many algorithms

You have seen a good number of algorithms now. You do not have to remember each line of them. Most follow one of four plans. When you know the plans, you can use them for problems that nobody has shown you.

## The four plans

| Plan | The idea | Where you saw it |
|---|---|---|
| **Try everything** | Check each possibility | Compare all pairs of customers (2.6), linear search |
| **Divide and conquer** | Cut the problem, solve the parts, join the answers | Merge sort, binary search |
| **Greedy** | Take what looks best now, and do not go back | The largest coin first (2.7) |
| **Keep the small answers** | Solve each small problem once, and build larger answers from them | Fibonacci with a memory |

The fourth plan has a strange name: **dynamic programming**.

::: rule Dynamic programming
**Dynamic programming** solves a problem by answering all smaller problems first and keeping their answers. It fits when the same small problems are needed again and again.
:::

## The coins, solved

In Chapter 2, the greedy plan failed. With coins of 1, 3 and 4, it paid 6 as 4 + 1 + 1. But 3 + 3 needs one coin less.

The new plan answers the question for 0 first, then for 1, then for 2, and so on. For each amount, it tries each coin as the *last* one, and looks up the answer for the rest.

{{sim coins}}

::: example The answer for 6
| Last coin | Rest | Coins for the rest | Together |
|---|---|---|---|
| 1 | 5 | 2 | 3 |
| 3 | 3 | 1 | **2** |
| 4 | 2 | 2 | 3 |

The smallest is 2. The rest was only looked up, not calculated again.
:::

{{code 04/Coins/Program.cs 6-19}}

{{output coins}}

The third line shows a case that is easy to forget: with coins of 2, nobody can pay 3. So the method gives back `null`, and not a wrong number.

## A way to start

What do you do with a problem that you have never seen?

1. Say it in your own words, and solve two small examples by hand.
2. Write down the special cases: nothing, one item, equal items, a circle.
3. Write the simplest program that is right, even if it is slow. Test it with your examples.
4. Ask what kind of question it is: by key, in order, most urgent, can I get there?
5. Choose a structure or a plan, and make it quicker. The slow program checks the quick one.
6. Measure whether it was worth it. Chapter 5 shows how.

::: why
Why write a slow program first, when you know that you will replace it? Because it is easy to get right. After that, you can compare the clever version with it on thousands of random examples. Chapter 2 called this a reference.
:::

::: mistakes
- **Using the greedy plan because it is short.** Look for a counterexample first.
- **Dynamic programming for parts that do not repeat.** The halves in merge sort are all different, so a memory would not help.
- **Starting with the clever version.** If it is wrong, you have nothing to compare it with.
:::

## Quick check

{{ask ch4-9}}

## Explain it yourself

{{tell ch4-9}}
