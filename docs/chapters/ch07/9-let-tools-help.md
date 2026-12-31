---
chapter: 7
lesson: 9
needs:
  - "7.2 the usual style of C#"
  - "6.10 a small program finds gaps"
---

# Let tools take care of the style

Two developers argue for twenty minutes about where a brace belongs. Both are paid for this. The program is not better afterwards, and both are in a bad mood. A tool could have decided it in a second, the same way each time, and nobody would have been angry with it.

## Three helpers that come with .NET

::: rule Style as a file
The style of a project is written into a **file**, and a tool checks it. Then nobody has to discuss it in each review.
:::

| Helper | What it does |
|---|---|
| `.editorconfig` | A text file with the rules. Editors and tools read it |
| `dotnet format` | Changes files so that they follow the rules. With `--verify-no-changes`, it only checks |
| **Analyzers** | Several hundred checks while the program is compiled, such as “this can be null” or “you look twice in the dictionary” |

## We switched them on for TaskFlow

TaskFlow compiles, passes 76 tests, and looks tidy. We turned on the recommended checks. The result: **87 warnings**, from nine rules.

```text
50  CA1707  names with an underscore
23  CA1848, CA1873  faster ways to write log lines
14  six other rules
```

::: idea Do not obey, decide
A tool does not know your project. For each rule, read what it means, and then choose: **repair** the code, **change** the setting, or **switch the rule off**. In all three cases, write down why.
:::

{{sim triage}}

This is what we decided:

- **CA1707, underscores.** All 50 were names of tests, such as `Ben_CannotReadOrDelete_AnasTask`. We like them, because they read like sentences. So the rule is off, but only for tests.
- **CA1848 and CA1873, log lines.** They matter for programs that write thousands of lines in a second. TaskFlow writes one now and then. So they are only a hint in the editor.
- **The other rules** were right. We repaired the code.

The decisions are in the file, each with its reason:

{{code taskflow-ch07/.editorconfig 13-24}}

::: example One of the repairs
The code asked twice: is the key there, and then, what is its value?

{{code taskflow-ch07/TaskFlow/Services/EfDependencyRepository.cs 32-38}}

`TryGetValue` asks once and gives two good names on the way. You know this from Chapter 3. Here, a tool reminded us.
:::

## Zero, and it stays zero

Now there are no warnings. How long will that last? Until the first Friday evening, unless somebody watches. So a computer watches. Two lines in the automatic check of the project:

```text
dotnet format --verify-no-changes
dotnet build -warnaserror
```

If a change brings a new warning, the check fails, and the author sees it at once.

::: why
Why aim for *zero* and not for “few”? With 86 warnings, nobody notices number 87, even if it is the important one. With zero, each new one stands out. It is like a smoke alarm: if it beeps all day, you stop hearing it.
:::

::: mistakes
- **Turning on all rules and repairing everything on the same day.** Decide rule by rule.
- **Switching a rule off without a reason.** The next person will not know whether it was a decision or laziness.
- **Mixing a large change of format with a change of behavior.** Make two separate changes. Otherwise nobody can find the important lines in the review.
:::

## Quick check

{{ask ch7-9}}

## Explain it yourself

{{tell ch7-9}}
