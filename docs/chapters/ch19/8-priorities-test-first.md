---
chapter: 19
lesson: 8
needs:
  - "19.2 a list of examples"
  - "18.2 the real app in a test"
---

# TaskFlow: a rule, test-first

Ana has given her tasks priorities, weeks ago. “Pay the insurance: low.” It is due tomorrow now, and still stands at the very bottom, in gray. The list does what she said. But it does not do what she needs.

## The wish, as examples

> An overdue task should count as high. If it is due today or tomorrow, it should count one level higher. I do not want to change anything myself for this.

The list, before the first line of code:

1. Without a date: as chosen
2. Overdue: high, and say why
3. Due today or tomorrow: one level higher. And in two days? Not yet
4. Finished tasks: never raised
5. The list sorts by the raised level
6. The page shows the reason

The first four are a pure rule: a task and a day go in, and a level comes out. So it lives in the innermost layer, without a database and without a clock.

## Round by round

Round 1 (without a date) was a silly answer: `return new(task.Priority);`. Round 2 (overdue) was one line. Round 3 was quick, too:

```csharp
if (task.Due == today || task.Due == today.AddDays(1)) …      // one level higher
```

Everything green. Do you see the mistake? We did not see it. But number 4 was still on the list:

```text
RED   AFinishedTask_IsNotRaised(dueIn: 0)
      Expected: EffectivePriority { Level = Low }
      Actual:   EffectivePriority { Level = Medium, RaisedBecause = due today }
```

A finished task, raised because it is due today. Without the list, it would have gone out like this.

While tidying up, we noticed that `TaskItem` has long known what “due soon” means, including the finished ones. So we asked it, in place of comparing the dates a second time:

{{code taskflow-ch19/TaskFlow.Domain/Models/PriorityRules.cs 14-24}}

::: rule Tidy up with a net
After “green”, ask: does something like this exist already? Can a name explain it better? The tests tell you within a second whether it still does the same.
:::

{{sim rounds19}}

## Two more that were not on the list

**Overdue, and high already.** On the page, it said: “raised from High”. Nothing had been raised. We had seen it while looking at the page. So: a new test, red, one line, green.

**An empty reason.** The middle test for the page was red: “raised from Low: ”, with nothing behind it, for a task that had *not* been raised. The rule was right: it gives back `null` if there is no reason. But the page hands on `null` as an *empty text*. You know this from Chapter 18. It happened to us again.

::: example Why was the old test green?
Since Chapter 9, a test has compared 240 versions of the list with an approved file. We have changed the order, and it stayed green! Was it asleep? No. In its sample data, all tasks that are due soon are “high” anyway. A test protects only the cases that are in its data. So a new rule needs new examples.
:::

::: why
Were we quicker with it? Hard to say. We wrote the rule twice: once quickly, and once properly. But we never searched. Each time, the mistake was in the last three lines. And at the end, there was nothing left to do: no tests to write afterward, and no evening on which somebody asks whether we are really finished.
:::

::: mistakes
- **Storing the raised level in the database.** Tomorrow, it is another one. Calculate it when you show it.
- **Only a color for it.** Somebody who cannot see colors, or listens to the page, learns nothing. Our page says the reason in words.
:::

## Quick check

{{ask ch19-8}}

## Explain it yourself

{{tell ch19-8}}
