---
chapter: 1
lesson: 6
needs:
  - "C# 21 how `Program.cs` sets up services and middleware"
  - "C# 23 how a repository uses EF Core"
  - "C# 28 how to run tests with `dotnet test`"
---

# Reading code you did not write

On your first day in a new team, you will probably not start a new project. You will get an old one, with thousands of lines, written by people you may never meet. So an important skill is to understand code that is not yours, quickly enough to be useful and carefully enough to break nothing.

::: rule Codebase
A **codebase** is all the code of a project, together with its tests, its settings and its documents.
:::

You will practice with **TaskFlow version 1**, the finished app from the C# book. Even if you built it yourself, pretend that you see it for the first time.

## Eight steps

1. **Read what the project says about itself.** Look for a README file and other documents.
2. **Build it and run its tests**, before you change anything.
3. **Find the starting point.** In an ASP.NET Core app, that is usually `Program.cs`.
4. **Follow one real request**, from the address to the database and back.
5. **Search instead of guessing** where something is.
6. **Read the tests.** They show how the code should behave.
7. **Look at the history.** It can tell you *why* something is the way it is.
8. **Write down** what you learned and what you still do not understand. Then ask a colleague exact questions.

Now do it with TaskFlow. You can follow on this page, or on your own computer:

```text
git clone https://github.com/guysnove/professional-software-engineering.git
cd professional-software-engineering/code/taskflow-v1
dotnet test TaskFlow.slnx
```

## Steps 1 and 2: what is it, and does it work?

The project file is short, but it says a lot.

{{code taskflow-v1/TaskFlow/TaskFlow.csproj 1-20}}

Line 1 says that this is a web application. Line 4 says that it uses .NET 10. The packages in lines 11 to 17 tell you that it uses Entity Framework Core with SQLite, and that it describes its web API. You know all this before you have read a single class.

Then run the tests. This is the result:

```text
Passed!  - Failed:     0, Passed:    41, Skipped:     0, Total:    41
```

::: why
Why run the tests before you change anything? Because you need a starting point. If a test fails now, you know that you did not cause it. If a test fails after your change, your change is the first suspect.
:::

There is also a yellow warning about an old test package. Nothing is broken, but write it down. Warnings are often the first sign of work that is waiting.

## Step 3: the starting point

`Program.cs` runs first. It shows how the parts of the app are connected. One line is especially useful:

{{code taskflow-v1/TaskFlow/Program.cs 32-35}}

Line 33 says: when some code asks for an `ITaskRepository`, it gets an `EfTaskRepository`. So if you want to know how tasks are stored, that is the class to read.

Further down is the list of middleware. Requests go through it in this order. A finished answer, such as “please sign in”, can end the trip early.

{{code taskflow-v1/TaskFlow/Program.cs 131-149}}

And lines 49 to 54 of the same file hold the security rule for the whole site: every page needs a signed-in user, unless the page says something else.

## Steps 4 and 5: follow one request, and search

Take the page of one task, `/tasks/3`. Where is its code? In Visual Studio Code, press **Ctrl+Shift+F** (on a Mac, **Cmd+Shift+F**) and search all files for `TaskDetails`, the name of this address. You get 7 results in 6 files:

| File | What it does with the page |
|---|---|
| `TasksController.cs` (twice) | Defines the address, and sends people there after saving |
| `StepsController.cs` | Sends people back there after a step is changed |
| `OldLinksController.cs` | Sends visitors of old addresses there |
| `Projects/Details.cshtml` | Links to it |
| `Tasks/Edit.cshtml` | Links to it |
| `Tasks/Delete.cshtml` | Links to it |

One search shows the definition and the places that use this name. If you change the address, these are the places to check. Text search has a limit: it finds this *name*. Code that builds the address `/tasks/3` in another way would not be in the list.

Here is the method that answers:

{{code taskflow-v1/TaskFlow/Controllers/TasksController.cs 64-75}}

It asks the repository. So the next stop is `EfTaskRepository`:

{{code taskflow-v1/TaskFlow/Services/EfTaskRepository.cs 22-27}}

{{code taskflow-v1/TaskFlow/Services/EfTaskRepository.cs 44-50}}

Look at `MyTasks()`. It starts with the tasks of the signed-in user and nobody else’s. `FindAsync` builds on it. That is why another person’s task looks as if it did not exist.

Now walk the whole way yourself. Compare what happens for Ana, for Ben and for a visitor who is not signed in.

{{sim trace}}

## Steps 6 and 7: the tests and the history

The tests are in the folder `TaskFlow.Tests`. Their names read like a list of promises. Open one that is close to your question.

Git remembers who changed what, and when. Two commands help:

```text
git log --oneline -- TaskFlow/Program.cs
git blame TaskFlow/Program.cs
```

The first command lists the changes of one file. The second shows, for each line, the last change that touched it. The words of that change may tell you the reason. Reading should not change anything, so finish with `git status`. It should say that there is nothing to commit.

## Step 8: write it down

After a short while, you have a table like this. It may be the first document that the project has ever had about these questions.

| Question | Answer | Where I found it |
|---|---|---|
| What is it? | A web app with .NET 10 and SQLite | `TaskFlow.csproj` |
| Does it work now? | Yes, 41 of 41 tests pass, with one warning | `dotnet test` |
| Where are tasks stored? | In the database, through `EfTaskRepository` | `Program.cs`, line 33 |
| Who can see a task on its page? | Only its owner | `MyTasks()` |
| What uses the name `TaskDetails`? | 7 places in 6 files | Search |

::: mistakes
- **Reading every file from top to bottom.** In a large project you will get lost. Follow one question at a time.
- **Changing the code before you have run it.** Then you cannot tell old problems from new ones.
- **Asking a colleague “how does it all work?”** Ask “why does line 33 use `AddScoped`?” An exact question is easier to answer.
:::

## Quick check

{{ask ch1-6}}

## Explain it yourself

{{tell ch1-6}}
