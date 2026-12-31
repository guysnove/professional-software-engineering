---
chapter: 4
lesson: 1
needs:
  - "3.5 the call stack holds the open method calls"
  - "C# 7 how to write a method that gives back a value"
---

# Methods that call themselves

How large is the folder with your photos? You add up the files in it. But there are folders inside, and folders inside those. For each inner folder you have the same question again, only smaller. When a problem contains smaller copies of itself, a method may call itself.

## Recursion

::: rule Recursion
**Recursion** means that a method solves a problem by calling itself for a smaller part of the same problem. The **base case** is the smallest problem, which it answers without another call.
:::

The usual first example is the factorial. 4! means 4 × 3 × 2 × 1. But 3 × 2 × 1 is just 3!. So 4! = 4 × 3!, and 3! = 3 × 2!, and so on, down to 1! = 1.

{{code 04/Folders/Program.cs 8-13}}

Line 11 is the base case. Line 12 is the step to a smaller problem.

Now follow the calls. Each open call waits on the call stack until the smaller one has an answer.

{{sim calls}}

## Three questions

When you write a recursive method, answer three questions:

1. **What is the smallest case?** One, an empty list, a folder with no folders inside.
2. **How does the problem get smaller?** `n - 1`, half of the list, one inner folder.
3. **If the smaller answer is right, how do I finish mine?** Multiply by `n`. Add my own files.

Then trust the smaller answer. You do not have to follow all levels in your head. If the base case is right, and each step makes a right answer out of a smaller right answer, the whole is right.

## Where recursion shines

For the factorial, a loop is just as clear. For folders in folders, recursion is much easier:

{{code 04/Folders/Program.cs 15-21}}

{{code 04/Folders/Program.cs 26-26}}

It needs six lines, for any number of folders inside folders. Where is the base case? A folder without inner folders: the loop in line 19 does not run, so there is no further call.

{{output folders}}

::: example Follow the folder "home"
`home` has one file with 100 bytes, and two folders: `photos` and `empty`.

- `photos` has 400 + 300 = 700, and the folder `summer` with 200. Together 900.
- `empty` has 0.
- `home` = 100 + 900 + 0 = **1,000**.
:::

::: mistakes
- **Forgetting the base case.** The method calls itself until the memory for the calls is full.
- **Not getting smaller.** `Factorial(n)` inside `Factorial(n)` never reaches the base case.
- **Following ten levels in your head.** Check the base case and one step. Tests do the rest.
:::

## Quick check

{{ask ch4-1}}

## Explain it yourself

{{tell ch4-1}}
