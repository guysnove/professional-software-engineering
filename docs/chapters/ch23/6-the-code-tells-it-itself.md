---
chapter: 23
lesson: 6
needs:
  - "15.1 a promise to strangers"
  - "23.5 treat documents like code"
---

# The code tells it itself

A restaurant has a menu on the wall, and one on each table. The price of the soup goes up. Somebody changes the wall. For three weeks, guests at the tables order soup for the old price. Two menus that somebody has to keep the same by hand will not stay the same.

## One source

::: rule Write it once
What can be **made** from the code is made from the code. By hand, you write only what the code does not know: how to begin, examples, and reasons.
:::

TaskFlow has described its API at `/openapi/v1.json` since the first book. There, a program can read which addresses there are, what goes in, and what comes out. But until now, it did not say what they are **for**.

## Three slashes

{{code taskflow-ch23/TaskFlow/Api/TasksApiController.cs 92-97}}

Comments with three slashes are special. The compiler reads them. If you write about a parameter `number`, and it is called `id`, it complains. And since .NET 10, ASP.NET Core puts them into the description. This is what another program now sees:

```text
PUT /api/tasks/{id}
  Replaces the fields of a task.
  Send the version that you have read. So nobody overwrites the work
  of somebody else without noticing it.
  409  Somebody else has changed the task. Read it again, and let the user decide.
```

One text. Whoever changes the code has it in front of his eyes. Whoever calls the API from another country reads the same.

{{sim threeslashes}}

## Not everywhere

Should you now put three slashes over each method in the whole program? Then you get this:

```csharp
/// <summary>Gets the title.</summary>
/// <returns>The title.</returns>
public string GetTitle() => …
```

Three lines, and not a single thing that you did not know before. In TaskFlow, we only do it for the API, because its readers **cannot see the code**. This is written down in the project file, so that nobody has to ask.

::: example What only you can write
On the page `docs/api/guidelines.md`, there is a table: “409 means: read it again, and **let the user decide**.” No program can work this out from the code. Nor this: “We never say whether a foreign task exists.” For these things, you need a human being, and they are the most valuable ones.
:::

::: why
What about AI programs that write comments by themselves? They are good at describing *what* the code does. This is exactly the part that you hardly need. They cannot know **why** it was done like this, unless it is written somewhere. But they then sometimes invent a reason that sounds good. Let them help with the wording. The reason must come from you.
:::

::: mistakes
- **Repeating the name:** “`CustomerId`: the id of the customer.”
- **Keeping a list of the API by hand** next to the one that is made from the code.
- **Leaving out the errors.** Whoever calls you needs them the most.
:::

## Quick check

{{ask ch23-6}}

## Explain it yourself

{{tell ch23-6}}
