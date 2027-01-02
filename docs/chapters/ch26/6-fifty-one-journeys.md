---
chapter: 26
lesson: 6
needs:
  - "26.3 waiting for the database"
  - "14.2 tables that point to each other"
---

# Fifty-one journeys

You are baking a cake, and need ten things from the supermarket. You drive there and buy the flour. Home. You look at the list: eggs. You drive there again. Each single purchase goes very quickly. And still, it will be a long afternoon.

## One for the list, and one for each row

A page shows 50 tasks, and for each one, how many steps are done. Somebody writes it the way he thinks it:

```csharp
foreach (var task in tasks)
    task.Count = await db.Steps.CountAsync(s => s.TaskId == task.Id);
```

One question for the list, and then one for **each** row. 1 + 50. This is called the *N+1 problem*, and it is probably the most common reason for slow pages with a database.

{{code 26/Journeys/Program.cs 4-18}}

{{output journeys}}

The same result. But look at the three times. What costs is not the answering, but the **way there and back**.

::: rule Ask once for everything
Collect first what you need to know, and then ask **one** question for all of it.
:::

{{sim shopping}}

## Why nobody notices it

With SQLite, the database is in the same program. The way is as short as to the refrigerator. 50 questions: one millisecond. With a database server next door, it is already 50. And if somebody one day moves the database to another data center, the page takes one and a half seconds, and nobody has changed the code.

And it hides well. You do not see any loop if it is in a helper that is called for each row, or if a page asks for a property that quietly fetches something.

## A test that counts

So do not wait until somebody complains. In TaskFlow, a test counts the questions:

{{code taskflow-ch26/TaskFlow.Tests/Integration/QueryPlanTests.cs 49-51}}

One question for 50 tasks. If somebody builds a loop one day, it says 50, and the test turns red. This works also with SQLite, where you would not feel it at all.

::: example How do I find it?
Switch on the log for the database for a moment, and open the page **once**. TaskFlow then writes down each question. Count them. Four or five are normal. If 50 almost identical lines run past, in which only the number is different, you have found it. This takes two minutes, and hardly any other two minutes bring you as much.
:::

::: why
Is one large question always better than many small ones? Almost always, but not without limits. If you join three long lists in one question, the database sends each combination, and two times a hundred become ten thousand rows. Then two or three separate questions are better. The aim is not “one”. The aim is: the number does **not grow** with the number of rows.
:::

::: mistakes
- **`await` in a loop** over rows, without asking yourself whether it is a journey.
- **Loading everything “to be safe”.** That is the opposite mistake, and it comes in lesson 9.
- **Calling a foreign API** once for each row. There, the journey is even longer.
:::

## Quick check

{{ask ch26-6}}

## Explain it yourself

{{tell ch26-6}}
