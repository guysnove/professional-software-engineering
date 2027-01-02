---
chapter: 12
lesson: 8
needs:
  - "12.7 33 errors as a list of things to do"
  - "12.3 turn the arrow around"
  - "11.8 a test compares the design with the code"
---

# TaskFlow in four projects

The list with the 33 errors lies on the table. Four classes hold a database that they should not know: the one that delivers messages, the one that watches completed tasks, the one that reminds, and the one for the accounts. We go through them one by one. After each one, we build again.

## A port in the words of the rule

What do the notifications really want from the database? We read the four queries and gave each of them a name:

{{code taskflow-ch12/TaskFlow.Application/Notifications/INotificationQueries.cs 5-13}}

No word about tables. `ReadyAfterAsync` is a question that you could ask a person: “Which tasks are free now that this one is finished?”

The query itself moved into the adapter, unchanged:

{{code taskflow-ch12/TaskFlow.Infrastructure/Data/EfNotificationQueries.cs 14-18}}

`AccountService` got a port in the same way. What **stayed** in it are the rules: the first account becomes the administrator, and after five wrong passwords, the account is locked. What **left** is the storing.

## The arrow has turned

Then we ran the tests from Chapter 11, with the old table:

```text
Not allowed by the design: Data uses Notifications, Data uses Services
```

This is no mistake. This is the aim of the chapter, made visible. Before, `Services` used `Data`. Now `Data` uses `Services`, because it *implements* what they ask for. We changed the table, the document, and wrote down why.

## One place knows all

Each layer registers its own classes. `Program.cs` needs two lines for that:

{{code taskflow-ch12/TaskFlow/Program.cs 27-29}}

::: rule Composition root
One place chooses which adapter goes into which port. In TaskFlow, this is `Program.cs` with `AddTaskFlowInfrastructure`. Nobody else knows all layers.
:::

It became 36 lines shorter. Number D-4 on the list of debts (“`Program.cs` gets longer with each chapter”) is paid.

{{sim swapdb}}

## Something we had not expected

The build stopped once more, with a message of quite another kind:

```text
Package 'Microsoft.Extensions.Identity.Core' 10.0.14 has a known high severity vulnerability
```

We had added a package, and .NET compares packages with a public list of known security holes. There was a newer version, 10.0.16. We took it for all packages. Chapter 20 is about this.

## What it cost, and what it brought

| | |
|---|---|
| **Price** | 3 more projects, 2 ports, more files. A new field of a task touches up to three projects |
| **Gain** | The compiler guards the rules. Use cases are tested without a database. Another database changes one project |

113 tests became 121. All the old ones pass, and they check the same as before. For the users, nothing has changed.

::: example One hole is left
The web refers to the infrastructure, because `Program.cs` needs it. So the compiler does **not** stop a controller that uses the database. The test from Chapter 11 still does. Two fences, for two different holes.
:::

::: why
Why are there tests for the project files too, if the compiler is on guard? The compiler only forbids circles. If somebody adds the package for Entity Framework to the application, “because then it compiles”, no circle arises. `LayerRulesTests` notices it.
:::

::: mistakes
- **A port for each table.** We made ports for *questions*. The repositories had been there before.
- **Ports with queries as a result** (`IQueryable`). Then the caller goes on building the query, and the database looks through.
- **Doing everything in one go.** After each class: build, test, save.
:::

## Quick check

{{ask ch12-8}}

## Explain it yourself

{{tell ch12-8}}
