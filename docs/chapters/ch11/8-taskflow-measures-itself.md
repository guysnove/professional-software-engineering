---
chapter: 11
lesson: 8
needs:
  - "11.7 a test as a guard"
  - "4.6 circles in a graph"
  - "9.3 safe moves"
---

# TaskFlow measures itself

Ten chapters long, we have added things to TaskFlow. Each time, we knew where they belonged. Or we thought so. Instead of drawing a beautiful picture from memory, we let a small program read the code and say who really uses whom. It found two things that we had not known.

## 1. Measure

`tools/modules.cs` reads each file and looks for lines such as `using TaskFlow.Data;`. The number says in how many files it was found:

```text
Api            Models 4  Notifications 1  Services 2
Controllers    Data 2  Models 5  Notifications 2  Services 6
Data           Models 2  Services 1
Notifications  Data 4  Models 3  Services 1  Settings 3
Services       Data 5  Models 14
ViewComponents Notifications 1  Services 2  Settings 1
```

(We have left out the folders that use nothing.) Do you see it? `Services` uses `Data`, and `Data` uses `Services`. That is a circle.

## 2. Write down how it should be

{{fig ch11-modules | Four levels. At the top the web: pages and the interface for programs. An arrow leads down to Notifications and Services. From there arrows lead down to Data, and from Data to Models. No arrow points up. | The design. All arrows point down. The web does not reach Data directly.}}

A short document, `docs/design/modules.md`, says what each module does, what it hides, and who may use whom. Two rules matter most:

- **No circles.**
- **The web never uses `Data`.** It asks a service. Why? “Each user sees only their own tasks” stands in the services. Who goes past them can forget it.

## 3. Let a test compare

{{code taskflow-ch11/TaskFlow.Tests/Architecture/ModuleRulesTests.cs 6-22}}

Three tests use this table. We ran them, and two failed:

```text
Not allowed by the design: Controllers uses Data, Data uses Services
Assert.Null() Failure: Value is not null
Actual:   "Data -> Services -> Data"
```

## 4. Repair

**The circle.** `SampleData` needed today’s date. The helper `Today()` lay in `Services`, because it was needed there first. It has three lines and knows nothing about tasks. We moved it into a new module, `Common`, that uses nothing. The circle was gone.

**The shortcut.** Two controllers asked the database themselves: the list of accounts, and our own page for notifications from Chapter 10. Yes, we built this one ourselves, one chapter ago.

The page with the accounts had no test. So first a test, then the move (9.2). Now `AccountService` answers, and the controller is short:

{{code taskflow-ch11/TaskFlow/Controllers/AdminController.cs 7-15}}

::: rule A design that is checked
A design that nobody checks is a wish. Write it down, **and** let a test compare it with the code.
:::

{{sim modules}}

::: example What the test does not see
It reads text. It sees `using` lines and full names. It does not look into the Razor pages, and it cannot tell whether a module has a *good* reason to use another one. This is still your job. But it never gets tired, and it never says “just this once”.
:::

109 tests became 113, and for the users, nothing changed.

::: why
`Notifications` may use `Data` directly. Is this not the same mistake? We decided it, and the document says why: a layer in between would only pass on calls and hide nothing. It also says when to look again. The difference between a mistake and a decision is often just that: somebody has thought about it and written it down.
:::

::: mistakes
- **Changing the table in the test, so that it passes.** Sometimes this is right. But then change the document too, and give the reason.
- **Drawing the design from memory.** Measure first.
- **Repairing everything at once.** One arrow after the other, with tests in between.
:::

## Quick check

{{ask ch11-8}}

## Explain it yourself

{{tell ch11-8}}
