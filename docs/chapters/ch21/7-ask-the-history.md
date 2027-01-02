---
chapter: 21
lesson: 7
needs:
  - "21.5 messages that say something"
  - "4.7 binary search"
---

# Ask the history

A strange house, and you are supposed to remove a wall. Is it holding something up? You could try it. Or you go to the archive, get out the old plans, and look at who built the wall, when, and for what. Ten minutes in the archive can save a roof.

## Four questions

| You ask | The command |
|---|---|
| What was going on here lately? | `git log --oneline -20` |
| The story of this one file, also under its old names | `git log --follow TaskListQuery.cs` |
| Who wrote this line last, and in which commit? | `git blame TaskListQuery.cs`, then `git show` with the id |
| When did this text appear or disappear? | `git log -S "RetryAfter"` |

`blame` is an unfortunate name. You are not looking for somebody to blame. You are looking for the **reason**, and it is in the message of the commit.

## Which of the thousand was it?

Version 1 worked. Today, it does not. In between lie 1,000 commits. Do you try them all? No: take the one in the middle. If it works, the mistake came later. If not, earlier. Half of them are gone.

{{code 21/Bisect/Program.cs 1-17}}

{{output bisect}}

::: rule Half, and half again
`git bisect` searches like a dictionary: in each step, half of the commits drop out. For 1,000, it takes about 10 tries.
:::

And it can do this alone. You give it a small script that tests one version:

```text
git bisect start HEAD v1.0.0
git bisect run dotnet test --filter RoundsOnlyOnce
```

Then you get a coffee. When you come back, it says: `5d3c1a7 is the first bad commit`.

{{sim halves21}}

::: example What you need for it
Three things, and you know all of them: a **test** that shows the mistake. **Small commits**, so that the answer is a small one. And a `main` on which **each** commit can be built. If every third one is broken, the search gets stuck. This is why the good habits from the last lessons are more than neatness.
:::

::: why
Is it not quicker to look for the mistake in the code? If you have an idea where it is, yes. Bisect is for the other case: you have no idea. It does not need to understand the program. It only needs somebody who says “works” or “does not work”. In a strange project, it is often the quickest way of all.
:::

::: mistakes
- **Using `blame` as an accusation.** The name next to the line is often somebody who has only moved it.
- **Counting commits** to measure how hard somebody works.
- **Looking only at the difference**, and not reading the message.
:::

## Quick check

{{ask ch21-7}}

## Explain it yourself

{{tell ch21-7}}
