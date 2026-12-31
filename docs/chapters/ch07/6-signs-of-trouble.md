---
chapter: 7
lesson: 6
needs:
  - "7.3 one job for each method"
  - "7.4 say it once"
---

# Signs of trouble

A good mechanic hears a noise and says: “Let me look at the brakes.” The noise is not the damage. It is a hint that tells her where to look. Code gives such hints too. With some practice, you notice them in seconds, before you have understood a single line.

## Code smells

::: rule Code smell
A **code smell** is a sign on the surface that often points to a deeper problem. It is a reason to look, and not yet a mistake.
:::

The word comes from Kent Beck and became known through Martin Fowler’s book *Refactoring*.

| Smell | Example | Usual repair |
|---|---|---|
| Long method | 73 lines, several jobs | Cut it into named parts |
| Repeated knowledge | The same order of priorities twice | One place |
| Magic number | `AddDays(2)` | A constant: `DueSoonDays` |
| Many parameters | Seven of them, two are `bool` | A small `record` with names |
| Yes-or-no parameter | `Make(jobs, day, true)` | Two methods, or say the name |
| Dead code | 40 lines in comments | Delete it. Git remembers |
| Text for everything | `"High"`, `"Hihg"` | A type of its own |

{{sim smells}}

## “True” says nothing

What does this line do? `Make(jobs, today, true)`. You have to look it up. In C#, you can say the name of the parameter:

```csharp
DailySummary.Write(jobs, today, includeDone: true);
```

If the two ways are very different, write two methods.

## Text that should be a type

```csharp
if (job.Priority == "Hihg") ...     // compiles, and is never true
```

A priority is not just any text. With an `enum`, there are exactly three values, and the compiler finds the typing mistake:

```csharp
enum Priority { High, Medium, Low }

if (job.Priority == Priority.Hihg) ...   // does not compile
```

::: example Must we change TaskFlow now?
TaskFlow keeps the priority as text and checks it when it is entered. Changing it would touch the database and many files. The gain is small today, because the check is there.

So we write it down and leave it. Noticing a smell does not mean that you must act on it at once.
:::

## Ask or do, but not both

`IsOverdueAndNotify(task)` looks like a question. Somebody calls it twice, or while searching for a mistake, and the user gets three messages.

::: rule Ask or do
A method should either **answer a question** or **change something**. A question can then be asked as often as you like.
:::

This rule is by Bertrand Meyer and is called *command-query separation*.

::: why
Why use such a vague word as “smell”? Because no rule fits all cases. A long method with a simple `switch` can be fine. A class with a single method can be right. The smell tells you where to look. You decide what to do.
:::

::: mistakes
- **Repairing each smell on sight.** Start with the code that is changed often.
- **`true, false, true` in a call.** Exchange two of them, and it still compiles.
- **Keeping old code in comments, “just in case”.** After a year, nobody dares to delete it.
:::

## Quick check

{{ask ch7-6}}

## Explain it yourself

{{tell ch7-6}}
