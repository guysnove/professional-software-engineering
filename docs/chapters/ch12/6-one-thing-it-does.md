---
chapter: 12
lesson: 6
needs:
  - "12.4 use case and port"
  - "8.9 two doors, one set of rules"
---

# One thing it does

At the counter of a town hall hangs a list: register an address, apply for a passport, sign up a dog. Each line is something that people come for. The list does not say “drawer 4” or “form B12”. You can read what this office is for without knowing anything about how it works inside.

## Use cases

::: rule Use case
A **use case** is one thing that the program does for somebody, written as one class or one method. It does not care who asks.
:::

Look at TaskFlow. Completing a task was written down twice, in the page and in the API: mark it, write a log line, announce it. Three steps, two places. In Chapter 10, we had to add the announcement to both. Now it exists once:

{{code taskflow-ch12/TaskFlow.Application/UseCases/CompleteTask.cs 6-17}}

And the controller is left with its real job, turning an answer into a page:

{{code taskflow-ch12/TaskFlow/Controllers/TasksController.cs 159-165}}

The API makes the same call and gives another answer: “204, done” in place of a page.

## The third door

Imagine a third way to complete a task: you answer an e-mail with “done”. Somebody writes the code that reads the mail, and then calls `completeTask.RunAsync(7)`. That is all. The announcement is not forgotten, because it does not stand in the doors.

{{sim thirddoor}}

## A test without a server

```csharp
var completeTask = new CompleteTask(tasksInMemory, new TaskEvents([listener]), noLog);

Assert.True(await completeTask.RunAsync(1));
Assert.Equal([1], listener.Heard);
```

No web server, no database, and a few thousandths of a second. The tests through the real pages from Chapter 10 stay too. They check that the doors are connected.

::: example What a use case may not contain
- `return View(...)` or a status code → this belongs to the web
- `db.Tasks.Where(...)` → this belongs behind a port
- `DateTime.Now` → hand in the clock
:::

::: why
Does TaskFlow now need a class for each action? No. “Show the list” is one call to a repository. A use case in between would only pass it on. We made one where several steps belong together **and** two doors need them. If you have neither, leave it out.
:::

::: mistakes
- **Names after the technology:** `TaskPostHandler`. Say what it does for somebody: `CompleteTask`.
- **One use case calls three others.** Then it is hard to see what happens. Put the common part into a service.
- **Asking for more than needed.** `RunAsync(int taskId)` is enough. It does not need the whole form.
:::

## Quick check

{{ask ch12-6}}

## Explain it yourself

{{tell ch12-6}}
