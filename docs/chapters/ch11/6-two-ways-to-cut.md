---
chapter: 11
lesson: 6
needs:
  - "11.2 a module hides a decision"
  - "11.5 shared data is strong coupling"
---

# Two ways to cut

Before there were search engines, libraries printed lists in which you could find a book by *each* word of its title. “War and Peace” stood there three times: under “and”, under “Peace” and under “War”. David Parnas took this small program in 1972 and cut it into modules in two ways. Then he asked what happens when something changes.

We do the same, with real code.

## What the program does

{{output indexhidden}}

Each title is turned: the first word goes to the end, again and again. The sign `|` shows where the title begins. Then everything is sorted.

## Cut 1: by the steps

Most people would draw it like this: read, turn, sort, print. One module for each step. They work on shared data:

{{code 11/IndexShared/Program.cs 8-33}}

All letters of all titles stand in one long list. Each module knows that, and so it can walk through it.

## Cut 2: by the decisions

Parnas asks another question. Not “which steps are there?”, but “**which decisions could change?**”. Each module hides one of them:

{{code 11/IndexHidden/Program.cs 7-35}}

The letters stand in one long list here too. But it is `private`. The others see only the interface: lines consist of words.

| Module | The decision that it hides |
|---|---|
| `PackedLines` | How the lines are stored |
| `Reader` | What the input looks like |
| `Rotator` | How a turned line is stored |
| `Sorter` | How and when sorting happens |
| `Printer` | What the output looks like |

## Now something changes

Memory is cheap today. We want to store each title simply as a list of words. **Guess before you read on:** how many classes must change in each version?

{{fig ch11-change | Two drawings with five boxes each. On the left, all five boxes are marked as changed: Store, Reader, Rotator, Sorter, Printer. On the right, only the box with the lines is marked, and the other four are not. | What had to change. Left: cut by steps. Right: cut by decisions.}}

We have built it. In cut 1, **all five** classes are different afterwards. In cut 2, there is **one** new class, and one line that chooses it. `Reader`, `Rotator`, `Sorter` and `Printer` are the same, letter for letter. All four programs print the same index.

{{code 11/IndexHiddenWords/Program.cs 16-25}}

::: rule Hide a decision
Do not cut a program by its steps. Make a list of the decisions that are difficult or likely to change, and let each module **hide one** of them from the others.
:::

Parnas called this *information hiding*.

{{sim parnas}}

::: example An honest comparison
| | Cut 1 | Cut 2 |
|---|---|---|
| Writing it the first time | Easier | Needs more thinking |
| Speed | A little faster | One more call for each word |
| Another way to store | 5 of 5 classes | 1 new class and 1 line |
| Three people build it | They must agree on all shared data | They agree on small interfaces |
:::

::: why
Does cut 2 make *each* change cheap? No. Say that small words such as “the” and “of” shall not start a line any more. Nobody had listed this decision, and it touches the `Rotator` in both versions. Modules help with the changes that you have thought of. So the list is worth some time.
:::

::: mistakes
- **The module exists, but its door tells the secret:** an interface with `GetLetters(int from, int to)`. Then everybody knows again how it is stored.
- **Thinking that steps are forbidden.** In cut 2, somebody also calls one thing after the other. But the steps are not the borders.
:::

## Quick check

{{ask ch11-6}}

## Explain it yourself

{{tell ch11-6}}

## Source

- D. L. Parnas, *On the Criteria To Be Used in Decomposing Systems into Modules*, Communications of the ACM, December 1972.
