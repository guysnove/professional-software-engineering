---
chapter: 7
lesson: 1
needs:
  - "1.8 technical debt"
---

# Code is read more often than it is written

You write a line once. After that, it is read: in the review, by the colleague who looks for a mistake, by the one who adds a feature, and by you in six months, when you have forgotten everything. So the question is not only “does it work?”. It is also “what does it cost to read?”.

## Try to read this

{{code 07/Before/Program.cs 12-42}}

What is `b`? What is `od`? Line 27 says “sort by priority”. Is that all it does? You can find the answers. But you have to work for each of them.

Now read this:

{{code 07/After/Program.cs 18-28}}

Both do the same. The second one tells you.

::: rule Maintainable
Code is **maintainable** when somebody who did not write it can understand it, change it and test it without great effort.
:::

{{sim readcost}}

## Five qualities

| Quality | The question |
|---|---|
| **Readable** | Does a new person understand it quickly? |
| **Changeable** | Does a small wish lead to a small change? |
| **Testable** | Can I check one part alone? |
| **Consistent** | Does it look like the rest of the program? |
| **Honest** | Do names and comments say what really happens? |

The last one is underestimated. A name that lies is worse than a name that says nothing.

## What it costs

Most work on a program happens after its first release: repairs, changes, new wishes. Each of them starts with reading. Unclear code makes each of these steps slower, and it hides mistakes. You know the picture from Chapter 1: **technical debt**. You save an hour today and pay a little each time somebody touches the code.

::: example Debt on purpose
The colleague built his summary in one afternoon, to find out whether anybody wants it. That was sensible. If nobody had wanted it, it would have been thrown away.

The mistake would be to build on it for years, because “it works”.
:::

::: why
Is clean code about beauty? No. It is about money and safety. And it does not have to be perfect. A good habit is to leave each place a little better than you found it: a clearer name here, one repetition less there. Over a year, that adds up.
:::

::: mistakes
- **Being proud of clever code.** If your colleague needs ten minutes for a line, it is not clever.
- **“I will clean it up later.”** Without a date and a note, later does not come.
- **Cleaning up everything at once.** Improve what you touch anyway.
:::

## Quick check

{{ask ch7-1}}

## Explain it yourself

{{tell ch7-1}}
