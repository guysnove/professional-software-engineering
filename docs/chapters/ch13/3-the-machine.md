---
chapter: 13
lesson: 3
needs:
  - "13.2 helpers come through the constructor"
  - "4.1 a method that calls itself"
---

# The machine that puts it together

You order a desk. In the factory, a list says: a desk needs a top and four legs. A leg needs wood and a screw. The worker begins with the screws and the wood, builds the legs, and then the desk. He does not have to understand desks. He only needs the lists, and he starts from the small parts.

## A container in a few lines

{{code 13/Container/Program.cs 9-24}}

It has two parts:

1. **`Add` takes a recipe:** “if somebody asks for `IMail`, create a `ConsoleMail`”.
2. **`Get` creates:** it reads from the constructor what is needed. For each helper, it calls **itself**. When all helpers are there, it creates the object.

{{code 13/Container/Program.cs 1-7}}

{{output container}}

Nowhere does it say `new Reminder(...)`. The machine has read the constructor and has seen: this needs an `IMail` and `Texts`.

::: rule Container
A **container** is a machine with a list of recipes. If you ask for an object, it reads the constructor, gets all the helpers first, and puts the object together.
:::

{{sim tree}}

## The real one

ASP.NET Core has a container built in. The recipes stand in `Program.cs`, or in the methods that it calls:

```csharp
services.AddScoped<ITaskRepository, EfTaskRepository>();   // asked for, given
services.AddScoped<CompleteTask>();                        // the class itself
```

Two rules for when there are **several** recipes for the same thing:

- Ask for one, `INewTaskRule`: you get the one that was registered **last**.
- Ask for all, `IEnumerable<INewTaskRule>`: you get **all of them**, in order. This is how TaskFlow’s checker gets its four rules.

The first one is useful in tests: register a fake at the end, and it wins.

::: example What happens with one click?
The page needs a `TasksController`. It needs `CompleteTask`. This needs the repository, which needs the database context, and the events, which need all observers, which need the notifier, which needs the channels…

The container builds this whole tree for each request, from the leaves up, in a tiny fraction of a second.
:::

::: why
Our machine can do the main thing. What is missing? It would run in circles if A needs B and B needs A. The real one notices this, as you saw in Chapter 10. It also knows **how long** each object shall live. This is the next lesson, and this is where the dangerous mistakes are.
:::

::: mistakes
- **Forgetting a recipe.** The message names the missing class: “Unable to resolve service for type …”.
- **Handing the container around** so that classes help themselves. See the service locator.
- **Using a container for a program with five classes.** Write `new` five times.
:::

## Quick check

{{ask ch13-3}}

## Explain it yourself

{{tell ch13-3}}
