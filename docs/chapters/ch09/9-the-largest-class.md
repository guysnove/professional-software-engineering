---
chapter: 9
lesson: 9
needs:
  - "9.2 a golden master"
  - "9.3 Extract Method"
  - "8.9 the rules for new tasks are in classes of their own"
---

# TaskFlow’s largest class

Nobody plans a class with 235 lines. It grows. A search, a filter, one more order, a special case for two people who edit at the same time: each addition is small and sensible. One day the class is the place where everything ends up, and nobody remembers what belongs there. In TaskFlow, this is `TasksController`.

## First the net

The task list can be shown in many ways: all or only open tasks, three orders, one project, a search. The tests covered nearly nothing of this.

So we wrote a golden master. One test asks for **240 addresses**, each mix of filter, order, project and search, also with nonsense values. For each one it records what a *person* would see:

{{code taskflow-ch09/TaskFlow.Tests/Integration/TaskList.approved.txt 1-4}}

It does not record the whole HTML. In there is a secret token that is different each time, so the comparison would fail each time.

At the first run, the test fails on purpose. It writes down what it has received. A person reads the file, and if this is what TaskFlow does today, it becomes the *approved* file. We read it, and learned something: a search for “report” does not find “Archive old reports”. Is that good? It is a question for the users, and it went to the list.

The form for editing also got three tests. One of them is for two browser windows that save the same task.

## Then the move

Filtering and sorting have nothing to do with web requests. They moved into a class of their own:

{{code taskflow-ch09/TaskFlow/Services/TaskListQuery.cs 13-26}}

This is what was left in the controller:

{{code taskflow-ch09/TaskFlow/Controllers/TasksController.cs 34-44}}

## The slip

This is the finished version. The first one had a different line for the priorities:

```csharp
"priority" => chosen.OrderBy(t => PriorityRank(t.Priority)),
```

It looks right. Do you see what is missing? The golden master did. **6 of the 240** addresses showed something else: “Login report”, a finished task with high priority, had moved up among the open ones. The old code sorted by `Done` first. One forgotten step, in a line that three people would have waved through in a review.

{{sim slip}}

::: example Now a small test is possible
Without a web server and without a database, a test can say it directly: finished tasks come last. It has four tasks and one line, and it is called `ByPriority_FinishedTasksComeLast`. If somebody makes the same slip next year, this name explains it.
:::

## The rest

- The rule “the project must exist” was still written twice. The form for editing now asks the class from Chapter 8.
- Three lines that prepare the form appeared three times. They became `EditFormAsync`.
- A field for the clock was left over. Nobody used it any more.

| | Before | After |
|---|---|---|
| Lines in `TasksController` | 235 | 201 |
| Tests | 87 | 95 |
| Decisions in the method for the list | 6 | 0 |

And the users? They see exactly what they saw before. This was the aim.

::: rule Refactoring in a review
A good refactoring tells its story in the history: first the tests, **then** the moves, one by one, and nothing else in between.
:::

::: why
The class did not become tiny, and it does not have to. It still takes requests and gives back pages, for ten different addresses. This is its one job. We stopped when the next step would not have made anything clearer.
:::

::: mistakes
- **Writing the tests after the move.** Then they record what you have built, with the slip inside.
- **Approving the file without reading it.** Then it may record a mistake forever. Reading it is half of the use.
- **Doing all classes in one go.** The largest one, then stop, and look again next time.
:::

## Quick check

{{ask ch9-9}}

## Explain it yourself

{{tell ch9-9}}
