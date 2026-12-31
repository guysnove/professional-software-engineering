---
chapter: 7
lesson: 8
needs:
  - "7.2 good names"
---

# Comments

On a machine in a factory hangs a note: “Do not switch off on Mondays!” The new worker wonders. Is that still true? Who wrote it, and why Mondays? Nobody knows, so for years nobody dares to touch the switch. One more sentence would have helped: “because the weekly backup runs then”.

## The code says what, the comment says why

::: rule Comment the why
Good code shows **what** happens. A comment explains what the code cannot show: **why** it is done in this way.
:::

These come from TaskFlow:

```csharp
// The answer does not say which of the two is missing.

// Book 2, chapter 5: this runs on every page, so it asks for two numbers, not for all tasks.

// The text that a person reads. In the HTML itself, the arrow is written as &#x2192;
```

You could not guess any of them from the code. Each one keeps somebody from “improving” the line and breaking something.

{{sim comments}}

## Comments that you can delete

| Comment | Problem | Better |
|---|---|---|
| `i++; // add one to i` | It repeats the code | Delete it |
| `// sort by priority` | Half of the truth: it also sorts by title | Let the code speak |
| `// check if the task is late and open` | It explains a condition | A method `IsOverdue` |
| `// TODO: fix this (2019)` | Nobody will | Write it on the task list, or delete it |
| 40 lines of old code | It confuses each reader | Delete it. Git remembers |

::: idea Try a name first
When you want to write a comment about *what* the code does, try to put these words into a name. A name moves with the code. A comment stays behind and becomes wrong.
:::

## Comments for people who call your method

For methods that others use, there is a special form with three slashes. The editor shows it when somebody points at a call:

```csharp
/// <summary>Writes the summary for one day.</summary>
/// <param name="jobs">The tasks of one user. The caller selects whose.</param>
/// <param name="today">The date of the user, not of the server.</param>
```

Look at the last line. It tells you something that the type `DateOnly` cannot say.

::: example Where does which explanation belong?
| What | Where |
|---|---|
| Why is this line so strange? | A comment next to it |
| How do I call this method? | `///` above it |
| Why did we choose SQLite? | A decision record (Chapter 1) |
| How do I start the program? | The README |
| What must the program do? | The requirements (Chapter 6) |
| How does it behave in this case? | A test with a good name |
:::

::: why
Would it not be safer to comment each line? No. Readers learn very quickly to skip comments that say nothing. Then they also skip the one that would have warned them. A few good ones are read.
:::

::: mistakes
- **Changing the code and not the comment.** Now it lies. Read the comments around each change.
- **An excuse in place of a repair:** “this is ugly, but…”. If you have the time to write it, you may have the time to fix it.
- **“Do not change!” without a reason.**
:::

## Quick check

{{ask ch7-8}}

## Explain it yourself

{{tell ch7-8}}
