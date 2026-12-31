---
chapter: 7
lesson: 2
needs:
  - "7.1 code is read more often than it is written"
---

# Names

Imagine a kitchen in which all jars say “jar”. The cook knows which one holds the salt. Then the cook goes on vacation. In a program, names are the labels on the jars. You write dozens of them each day, and nothing else that you do costs so little and helps so much.

## Say what it is for

::: rule A good name
A good name says **what something is for**. The reader does not have to look up how it is made.
:::

These are the names from the messy method, with better ones:

| Before | After | Why |
|---|---|---|
| `l`, `l2` | `jobs`, `shown` | What is in the list? |
| `b` | `includeDone` | What does “true” switch on? |
| `od`, `ds` | `overdue`, `dueSoon` | Only the author knew the short forms |
| `d` | `today` | It is not just any date |
| `Make` | `Write` | `DailySummary.Write` reads like a sentence |
| `n` | `days` | A number of what? |

{{sim names}}

## The habits of C&#35;

Follow the usual style, and your code looks familiar to other C# developers:

| What | Style | Example |
|---|---|---|
| Classes, methods, properties, constants | Each word starts with a capital | `TaskItem`, `DueSoonDays` |
| Variables, parameters | The first word is small | `includeDone` |
| Private fields | With an underscore | `_repository` |
| Interfaces | Start with `I` | `ITaskRepository` |
| Methods that you `await` | End with `Async` | `GetAllAsync` |
| Yes or no | Read like a question | `IsOverdue`, `HasSteps`, `CanStart` |

## Small rules that help

- **Long life, long name.** `i` is fine in a loop of three lines. It is not fine for a field of a class.
- **Use the words of the requirements.** If the document says “overdue”, do not call it `late` in one place and `expired` in another.
- **Leave out words without meaning:** `Data`, `Info`, `Manager`, `Helper`. A `TaskManager` could do anything.
- **Do not repeat the type.** `strName` tells you nothing that the editor does not know.

::: example When no name fits
You look for a name and end up with `CheckAndSaveAndNotify`. The name is not the problem. The method does three things. Cut it into three, and the names come by themselves.
:::

::: why
Is it dangerous to rename things? In a modern editor, hardly. In VS Code with the C# extension, F2 changes the name in all places at once. So you do not need the perfect name at the start. When you understand something better, rename it.
:::

::: mistakes
- **Short forms that you invented.** `usrPrjCnt` saves three seconds of typing and costs each reader ten.
- **A name that has become wrong.** `GetTasks` now also deletes old ones. Change the name or the method.
- **Too much.** `taskCollectionForTheDailySummary` in a method of five lines is as tiring as `l`.
:::

## Quick check

{{ask ch7-2}}

## Explain it yourself

{{tell ch7-2}}
