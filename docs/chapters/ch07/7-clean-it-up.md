---
chapter: 7
lesson: 7
needs:
  - "7.6 code smells"
  - "1.8 keep the behavior with tests"
---

# Clean it up without breaking it

You have found all the smells. The temptation is great to delete the 73 lines and write them again, properly this time. Do not. Somewhere in those lines is a small thing that you have not noticed, and somebody relies on it. There is a calmer way, and it takes about as long.

## First: hold on to what it does

::: rule Characterization test
A **characterization test** writes down what the code does **now**, right or wrong. If a change alters the result by mistake, this test fails.
:::

For the summary, that is simple. Take a list with all kinds of tasks: overdue, due today, due tomorrow, without a date, finished. Run the old method. Read the result line by line, and keep it as the expected text.

{{output before}}

Look at “2 days late” and “1 day late”, and at “1 other open task”. Somebody had thought about singular and plural. In a rewrite, this is what gets lost.

## Then: small steps

After each step, run the test.

| Step | What changes | Lines gone |
|---|---|---|
| 1 | Rename: `l2` becomes `shown`, `b` becomes `includeDone` | none |
| 2 | Loops that only filter become `Where` | many |
| 3 | The order of the priorities gets its own method | the copy |
| 4 | Both sections share `AddSection` | the second copy |
| 5 | The 2 gets a name | none |

{{sim steps7}}

If a test fails, the last step was the cause. It is small, so you undo it and look again. This is the whole trick.

## The result

{{code 07/After/Program.cs 18-59}}

{{output after}}

Character by character, it is the same text. This is what has changed:

| | Before | After |
|---|---|---|
| Largest complexity of a method | 36 | 6 |
| Deepest level of nesting | 3 | 1 |
| Names that you must decode | 10 | 0 |
| Places that know the order of priorities | 2 | 1 |

::: example Now the original wish
Show tasks that are due within three days: `private const int DueSoonDays = 3;`. One digit.

A new section for tasks without a date: one line that selects them, and one call of `AddSection`. Ten minutes, as it should be.
:::

## Two hats

While you clean up, you find a mistake, such as the clock from lesson 5. Do not repair it on the way. Finish the step first, with the behavior unchanged. **Then** repair the mistake as a change of its own, with its own test. Otherwise nobody can say why the result is different now.

::: why
Is a rewrite ever right? Sometimes: if the code is very small, or if its basic idea is wrong. But even then, write the characterization tests first. They are the list of all the little things that nobody remembers. Chapter 9 goes much deeper into this.
:::

::: mistakes
- **Cleaning up without tests.** Then you do not know whether it still does the same.
- **Ten changes, then one test.** If it fails, you search in ten places.
- **Repairing and cleaning up in one step.** Keep them apart, also in Git.
:::

## Quick check

{{ask ch7-7}}

## Explain it yourself

{{tell ch7-7}}
