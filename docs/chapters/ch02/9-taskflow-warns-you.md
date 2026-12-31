---
chapter: 2
lesson: 9
needs:
  - "2.3 a key makes two records easy to compare"
  - "1.6 where the code of TaskFlow lives"
  - "C# 19 how a form sends its data to a controller"
---

# TaskFlow warns you

On the bus, you add the task “Renew passport” with your phone. In the evening, at your laptop, you add “renew passport” again, because you forgot. TaskFlow should notice and ask. You have solved this problem already. It is the duplicate customer again, with a title instead of an e-mail address.

## Five decisions before the first line of code

1. **When are two titles the same?** When their keys are equal. The key ignores capitals, extra spaces, and `.`, `!` or `?` at the end. So “Buy milk” and “buy MILK!” are the same task. Other words mean another task.
2. **Which tasks count?** Only your own open tasks. If you finished “Renew passport” last year, it is not a duplicate.
3. **What happens then?** TaskFlow warns you, and a box “Add it anyway” appears. It does not forbid anything. You may have a good reason.
4. **What is not included?** The edit form and the web API do not warn yet. We write that down.
5. **How do we know that it works?** Tests for the key, and one test that uses the real form.

## The key, first version

The steps sound simple: make all letters small, remove extra spaces, remove the marks at the end. Here is a small program with a first version and a later one.

{{code 02/TitleKey/Program.cs 1-23}}

{{output titlekey}}

Look at the third title, `Buy milk ?`, with a space before the question mark. Some people type like this, and in French it is the normal way. The first version leaves a space at the end: `[buy milk ]`. This key is not equal to `[buy milk]`, so the duplicate is missed.

::: example Trace it by hand
| Step | First version | Better order |
|---|---|---|
| Start | `Buy milk ?` | `Buy milk ?` |
| Small letters | `buy milk ?` | `buy milk ?` |
| | Tidy the spaces: `buy milk ?` | Remove the mark: `buy milk␣` |
| | Remove the mark: `buy milk␣` | Tidy the spaces: `buy milk` |

The sign `␣` stands for a space. In the first version, nothing removes it any more.
:::

Every single step was correct. Only the order was wrong. Try it:

{{sim steps}}

::: why
Why did the tests not find this at once? Because each step was tested in the head, one at a time, and each one is right. The mistake lives *between* the steps. Only a test of the whole method with an awkward title can find it. This title came from asking “what else do people type?”.
:::

## The code in TaskFlow

The matcher is a small class of its own, so you can test it without a web page and without a database.

{{code taskflow-ch02/TaskFlow/Services/TitleMatcher.cs 5-26}}

`FindOpenDuplicate` goes through the tasks once. Why not a dictionary, as in lesson 6? Because there is only one new title to look for. Filling a dictionary would mean going through all tasks anyway.

The controller asks the matcher before it saves:

{{code taskflow-ch02/TaskFlow/Controllers/TasksController.cs 103-113}}

`GetAllAsync` returns only the tasks of the signed-in user, as you saw in Chapter 1. If there is a match, the page shows the message and the box:

{{code taskflow-ch02/TaskFlow/Views/Tasks/Create.cshtml 11-19}}

## The tests

{{code taskflow-ch02/TaskFlow.Tests/Unit/TitleMatcherTests.cs 8-20}}

With the first version of the key, the test in line 12 failed:

```text
Assert.Equal() Failure: Strings differ
Expected: "buy milk"
Actual:   "buy milk "
```

With the better order, everything passes. Version 1 had 41 tests, and 13 new ones came with this feature:

```text
Passed!  - Failed:     0, Passed:    54, Skipped:     0, Total:    54
```

## Say what is missing

A good change also names its limits:

- The edit form and the web API do not warn.
- “Renew my passport” is not found, because the words are different.
- The check loads all tasks of the user to compare one title. For a few hundred tasks that is fine. For very many, the database should do the search. That is a topic for Chapter 14.

::: idea Inform, and let the user decide
A program can compare two texts. It cannot know why somebody wants the same task twice. So it says what it has found, and the user decides.
:::

::: mistakes
- **Forbidding what you should only question.** The user may know something that the program does not.
- **Changing the title itself.** The key is only for comparing. The user’s own spelling is saved and shown.
- **Hiding a limit.** Written down, it helps the next developer. Hidden, it becomes a surprise.
:::

## Quick check

{{ask ch2-9}}

::: own
Does the better version handle the title `Buy milk ! !`, with two marks and a space between them? Trace it by hand first. Then add this title to the list in the program above and run it. Is it worth another change?
:::

## Explain it yourself

{{tell ch2-9}}
