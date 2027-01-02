---
chapter: 2
lesson: 6
needs:
  - "2.4 the formula for the number of comparisons"
  - "C# 9 collections, such as a list and a dictionary"
---

# A faster way

The program from lesson 5 is correct. For BrightCart’s 3,000 customers it makes about 4.5 million comparisons, and that is quick. But the shop is growing. With 300,000 customers, it would make about 45 *billion* comparisons. That is 100 times as many customers, but 10,000 times as much work. Time for the fourth phase: look back, and ask whether there is a better way.

## Sort them into pigeonholes

Think of an old post office with a wall of pigeonholes. The worker takes a letter, reads the name, and puts it into the right hole. Two letters for the same person end up together, although nobody ever compared the two letters.

{{sim holes}}

As pseudocode:

```text
FIND GROUPS (customers)
  groups ← empty set of pigeonholes
  for each customer
      key ← the tidy e-mail address
      if the key is empty, go on with the next customer
      if there is no pigeonhole for this key, make one
      put the customer into this pigeonhole
  give back all pigeonholes with more than one customer
```

In C#, the wall of pigeonholes is a `Dictionary`. You give it a key, and it finds the right place very quickly. Chapter 3 shows how it does that.

{{code 02/Groups/Program.cs 24-42}}

- **Line 33** is the decision about missing addresses again.
- **Lines 34 to 38** make a new pigeonhole if there is none for this key.
- **Line 41** counts the pigeonholes with more than one address.

## Count the work

This program counts the steps of both algorithms for 1,000 made-up addresses. Every 100th one repeats an earlier address in another spelling.

{{code 02/Groups/Program.cs 1-22}}

{{output groups}}

Both find the same 10 duplicates. One needs 499,500 comparisons, and the other goes through the list once.

::: idea Test the fast one against the simple one
The simple algorithm is slow, but it is easy to see that it is right. So let both work on the same data and compare the results. If they disagree, one of them has a mistake. This is one of the best ways to test a clever algorithm.
:::

## Measure the time

We also measured both with a stopwatch, in one run on one computer:

| Customers | Every pair | Pigeonholes |
|---|---|---|
| 1,000 | 19 milliseconds | 0.8 milliseconds |
| 5,000 | 468 milliseconds | 1.7 milliseconds |
| 20,000 | 9,773 milliseconds | 24 milliseconds |

Your numbers will be different, and a second run would give other numbers again. Look at the pattern. From 5,000 to 20,000 there are 4 times as many customers. So there are 4 × 4 = 16 times as many comparisons. The measured time was about 21 times as long, because other things in the computer cost time as well. Chapter 5 shows how to measure more carefully, and gives this kind of growth a name.

{{sim growth}}

## Is the faster one simply better?

Not for every question.

| | Compare every pair | Pigeonholes |
|---|---|---|
| **Works for** | Any rule, also “these two names are similar” | Only when equal things have equal keys |
| **Work for large lists** | Grows very fast | Grows about as fast as the list |
| **Memory** | Very little extra | Needs room for the pigeonholes |

“Jon” and “John” are similar, but their keys are different, so they land in two pigeonholes. Real programs often combine both ideas. First they sort roughly, for example by postal code. Then they compare every pair, but only inside each small group.

::: why
There is a second reason for the difference in time. The simple program works out the key again and again: twice in each comparison. The pigeonhole program does it once for each customer. Moving slow work out of a loop helps. But it does not change the shape of the growth: twice as many customers would still mean about four times as many comparisons. A better algorithm changes the shape.
:::

::: mistakes
- **Making it fast before it is right.** A wrong answer does not get better when it arrives sooner.
- **Believing a guess about speed.** Count or measure, with realistic amounts of data.
- **Using the clever version for 20 items.** If the list stays small, the simple version may be the better choice, because it is easier to read.
:::

## Quick check

{{ask ch2-6}}

## Explain it yourself

{{tell ch2-6}}
