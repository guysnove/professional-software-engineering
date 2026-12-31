---
chapter: 2
lesson: 5
needs:
  - "2.4 the pseudocode for finding pairs, and how to trace it"
  - "C# 10 how to use a debugger"
---

# Code that runs and is wrong

The compiler finds a missing semicolon. A crash shows you a message and a line number. But there is a third kind of mistake: the program runs, prints something, and the answer is wrong. Nothing stops, and nobody is warned.

## First, the right program

Here is the algorithm from lesson 4 in C#. Compare the two loops with the pseudocode. They match line by line.

{{code 02/Duplicates/Program.cs 19-40}}

`?? ""` in line 21 turns a missing address into an empty text, so the rest of the code does not have to worry about it. `Trim` removes the spaces at both ends. `ToLowerInvariant` makes all letters small, and it does so in the same way on every computer. You remember from Chapter 1 why that matters.

At the top of the file are the customers and three small tests:

{{code 02/Duplicates/Program.cs 1-17}}

{{output duplicates}}

## Now a small mistake

::: rule Logical mistake
A **logical mistake** is a mistake in the thinking. The code compiles and runs, but it does something else than you meant.
:::

Select “Run this program” above. In the inner loop, change `int j = i + 1` to `int j = i`. This could happen to anyone at the end of a long day.

**Guess before you run it.** What will the program compare now that it did not compare before?

::: example What the program says, and what it means
```text
WRONG pairs in the sample: expected 2, got 7
ok    pairs in an empty list: expected 0, got 0
WRONG pairs with one customer: expected 0, got 1
```

There is no error and no warning, only a wrong number. But look at the difference: 7 − 2 = **5**. The sample has five customers with an address. Each one was compared with the same customer, and of course they matched.
:::

A test that only says “it found some duplicates” would have passed. The exact number gave the clue.

## A method for finding mistakes

This time you knew the mistake. Usually you do not. Then this method helps:

1. **Make it happen again.** Find the exact input that gives the wrong answer. A failing test is best.
2. **Make it smaller.** Find the smallest input that still fails. Here, one customer is enough.
3. **Predict, then look.** What should happen? What does happen? Write both down.
4. **Trace it**, by hand, or with “Step through” on this page, or with a debugger. Stop where the program leaves your prediction.
5. **Repair the cause.** Not the symptom.
6. **Keep the test.** It will warn you if the mistake ever comes back.

::: why
What is wrong with repairing the symptom? You could remove all pairs in which both customers are the same one. The result would look right. But the loop would still do useless work, and the next person who reads it would believe that `j = i` is correct. Repair the place where the thinking went wrong.
:::

## Other helpers

- **Explain the code aloud,** line by line, to a colleague or to a toy on your desk. While you explain, you often hear the mistake yourself. Programmers call this *rubber duck debugging*.
- **Print values in the middle,** such as `i`, `j` and the two keys.
- **Look at what has changed.** If it worked yesterday, `git diff` shows the difference. The C# book, chapter 28 shows how `git bisect` finds the change that broke something.

::: mistakes
- **Changing the test until it passes.** First find out which one is wrong, the test or the code.
- **Changing three things at once.** If it works afterwards, you do not know why.
- **Stopping when the message is gone.** Can you say in one sentence what was wrong? If not, you may have hidden it.
:::

## Quick check

{{ask ch2-5}}

You can repair a program with this kind of mistake in the [practice](practice.md#programs).

## Explain it yourself

{{tell ch2-5}}
