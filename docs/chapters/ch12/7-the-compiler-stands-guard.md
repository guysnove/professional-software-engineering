---
chapter: 12
lesson: 7
needs:
  - "11.7 how strong is the fence"
  - "12.4 from the inside to the outside"
---

# The compiler stands guard

In Chapter 11, a test guarded the borders of TaskFlow. It works, but it comes after the fact: you write the forbidden line, it compiles, and later the test complains. There is a stronger fence. What if the forbidden line could not even be written, because the other class does not exist from there?

## A project sees only what it refers to

In .NET, a program can consist of several *projects*. A project can use a class of another one only if its project file refers to it. This is the whole reference from the application to the domain:

```xml
<ItemGroup>
  <ProjectReference Include="../TaskFlow.Domain/TaskFlow.Domain.csproj" />
</ItemGroup>
```

There is no line for the infrastructure. So for the code in `TaskFlow.Application`, there *is* no database.

{{fig ch12-projects | Four boxes. At the top the web project. Arrows lead from it down to Application and to Infrastructure. Infrastructure points to Application, and Application points to Domain at the bottom. | The four projects of TaskFlow. All arrows lead to the domain.}}

::: rule References point to the rules
Domain refers to nothing. Application refers to Domain. Infrastructure refers to Application. The web refers to both, because it puts everything together.
:::

.NET does not allow circles between projects at all. If you try to add a reference back, the build stops and says so.

## We move

How do you divide a program that has grown for years? In this order:

1. Create three empty projects with the references above.
2. Move the domain: what a task, a project and a user are. They need nothing.
3. Move everything else to where it belongs, **without repairing anything**.
4. Build.

Then the compiler wrote our list of things to do: **33 errors**, all in the application.

| File | Errors | What it used |
|---|---|---|
| `AccountService` | 9 | Database, and packages that were missing |
| `DueReminders` | 9 | Database, and the background job |
| `Email` | 4 | Packages |
| `Notifier`, `TaskEvents`, `NotificationRepository` | 3 each | Database |
| `Channels` | 2 | Packages |

Before, all of this was there as well. Nobody had seen it.

{{sim moveit}}

::: example Two kinds of errors
**“There is no `TaskFlowDbContext`.”** Here, a rule really holds the database. It needs a port. This is design work.

**“There is no `ILogger`.”** Here, only a small package is missing. A web project gets it for free, and a plain one must ask for it. This is a line in the project file.

Sort the errors first. We had feared 33 problems, and there were 4 classes with a wrong arrow.
:::

::: why
Why move first and repair later? Because moving changes nothing in the code, and the history of Git shows it as a move. If you repair at the same time, nobody can see in the large difference what was really changed. Two hats, again (9.4).
:::

::: mistakes
- **Adding the missing reference**, because then the errors disappear. They are the reason why you are doing this.
- **Forgetting the files that name folders:** the Dockerfile, the settings for the editor, the scripts.
- **Dividing when the borders still move.** As long as you move classes each week, folders and a test are better.
:::

## Quick check

{{ask ch12-7}}

## Explain it yourself

{{tell ch12-7}}
