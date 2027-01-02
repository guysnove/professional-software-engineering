---
chapter: 13
lesson: 8
needs:
  - "13.5 captive dependency"
  - "12.8 each layer registers its own classes"
---

# TaskFlow checks its services

TaskFlow registers 22 scoped services, 4 singletons, a database context and a background job. Are all of them right? We believe so. In Chapter 11, we believed that we knew who uses whom, and a test found two mistakes. So this time, we let a test look first, and then we put a mistake into the code on purpose.

## A test for the whole list

It starts the real app, takes the list that `Program.cs` has made, and lets the container check it strictly:

{{code taskflow-ch13/TaskFlow.Tests/Architecture/ServiceGraphTests.cs 22-27}}

A second test compares the lifetimes of the important services with our plan:

{{code taskflow-ch13/TaskFlow.Tests/Architecture/ServiceGraphTests.cs 29-37}}

The first one asks: is it *allowed*? The second one asks: is it what we *meant*?

## A mistake on purpose

We changed one word: `AddSingleton<Notifier>()`. This is easy to do. The notifier feels like something that should exist once.

The tests complained at once:

```text
Cannot consume scoped service 'TaskFlowDbContext' from singleton 'Notifier'.
```

Then we started the same code like on a server, in production:

```text
Now listening on: http://localhost:5198
```

**It starts.** With the prisoner inside. The framework checks only in development.

## Closing the gap

{{code taskflow-ch13/TaskFlow/Program.cs 9-14}}

With these lines, the same mistake stops TaskFlow in production too. Is it good that an app does not start? Yes. A start that fails is loud, and everybody sees it in the first minute. Mixed-up users are silent, and somebody notices after weeks.

::: rule Fail at the start
Check at the start what can be checked at the start. An app that refuses to run is better than one that runs wrongly.
:::

The reason is written down in `docs/decisions/0002-check-the-services.md`.

{{sim gap}}

## A real finding

The rule “the project must exist” is registered twice: as one of the rules for new tasks, and by itself, because the form for editing asks it directly (9.9). Are these the same object in one request? We asked:

```text
Assert.Same() Failure: Values are not the same instance
```

Two recipes, two objects. Today, this does no harm, because the rule remembers nothing. But if it ever remembers the projects, the two would know different things. The repair: one recipe, and the other one hands on.

{{code taskflow-ch13/TaskFlow.Application/ApplicationServices.cs 16-19}}

::: example And `Program.cs`?
The registrations of the web moved into a file of their own, `WebServices.cs`. `Program.cs` had 168 lines. Now it has 77, and you can read in it how TaskFlow starts.
:::

121 tests became 130. For the users, nothing has changed.

::: why
Why did we put in a mistake on purpose, if all was fine? Because a guard that has never caught anybody has not proved anything. It took five minutes, and we learned that our guard slept in production.
:::

::: mistakes
- **Testing only whether the app starts on your own computer.**
- **Leaving the mistake in.** Make such experiments in a copy, or save your work first.
:::

## Quick check

{{ask ch13-8}}

## Explain it yourself

{{tell ch13-8}}
