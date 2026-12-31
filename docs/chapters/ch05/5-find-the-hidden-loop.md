---
chapter: 5
lesson: 5
needs:
  - "5.3 the rules of Big O"
  - "3.3 what is slow in a list"
---

# Find the hidden loop

A colleague shows you a method with one loop and says: “It is linear.” You look at line 15 of the import again, and you know better. The most expensive loop is often the one that nobody wrote down. This lesson gives you a small set of rules and a list of usual suspects.

::: rule Hidden loop
A **hidden loop** is a single line that goes through many items inside a ready-made method.
:::

## Five rules for reading

| You see | You write |
|---|---|
| One loop over n items | O(n) |
| Two loops, one **after** the other | Add: n + n, so O(n) |
| A loop **inside** a loop, both over n | Multiply: O(n²) |
| A loop in which the counter doubles, or the rest is halved | O(log n) |
| A loop over `a` items inside a loop over `b` items | O(a × b) |

A loop inside a loop is not always quadratic. If the inner one always runs 7 times, for the days of a week, the work is 7n. That is O(n).

## The usual suspects

These lines have no `for`, but there is a loop inside:

| Line | Cost |
|---|---|
| `list.Contains(x)`, `list.IndexOf(x)` | O(n), it reads the list |
| `list.Insert(0, x)`, `list.Remove(x)` | O(n), items move |
| `text += word` | O(length), it copies the whole text |
| `items.ToList()`, `items.OrderBy(...)` | O(n), O(n log n) |
| `items.Count()` on a sequence | often O(n), it may have to count |
| A question to a database | a trip over the network |

One of them alone is harmless. **Inside a loop**, it is multiplied.

{{sim loops}}

::: example Text, one word at a time
A text in .NET never changes. So `text += word` makes a *new* text and copies everything that was there. For n words, it copies 1 + 2 + 3 + … words: O(n²).

We joined 40,000 words, in one run on one computer. With `+=` it took 2,946 milliseconds. With a `StringBuilder`, which adds to a buffer with free room, it took 0.7. For two or three words, `+` is perfectly fine.
:::

## A report for each project

For each project, show how many tasks are open and which one is next. The first version reads well, and it goes through *all* tasks for *each* project:

{{code 05/Report/Program.cs 5-11}}

With p projects and n tasks, that is O(p × n). The second version groups the tasks once:

{{code 05/Report/Program.cs 13-17}}

{{output report}}

`ToLookup` is a dictionary from each project to its tasks. Now it is O(n + p). With 1,000 projects and 100,000 tasks, 100 million looks become 100,000.

## Test your answer: double it

Run the program with n items, and then with 2n. Divide the two times.

| The time becomes | The program is probably |
|---|---|
| about the same | O(1) or O(log n) |
| about twice as long | O(n) or O(n log n) |
| about four times as long | O(n²) |

::: why
Why “probably”? One measurement can be disturbed by other programs. We did this for a quadratic method and got the factors 4.0, 3.9 and 3.5. So use several sizes, and look for the pattern.
:::

::: mistakes
- **Counting the loops that you see.** Ask for each call inside a loop: what does *it* cost?
- **`ToList()` inside a loop.** Do it once before the loop.
- **Asking the database once for each item.** This is so common that it has a name, the *N+1 problem*. Chapter 14 shows the repair.
:::

## Quick check

{{ask ch5-5}}

## Explain it yourself

{{tell ch5-5}}
