---
chapter: 11
lesson: 4
needs:
  - "11.3 a simple view"
  - "C# 11 private fields and properties"
---

# Keep the rules inside

A bank could put its money on a table in the hall, with a notebook: “Please write down what you take.” Most people would write it down. One day, somebody is in a hurry. A real bank has a counter. You say what you want, and the bank keeps the book itself.

## The notebook on the table

{{code 11/Leaky/Program.cs 15-20}}

The rule is: `OpenCount` is the number of tasks that are not done. Where does this rule stand? **Nowhere.** It is in the heads of all who use the class. Each of them must think of it each time. In lines 6 to 8 of the program, one of them does not:

{{code 11/Leaky/Program.cs 1-9}}

{{output leaky}}

“0 tasks left.” Nothing has crashed. There is just a wrong number, and somebody will believe it.

## The counter

{{code 11/Leaky/Program.cs 23-42}}

::: rule Encapsulation
**Encapsulation:** the data is private. It can be changed only by methods that keep the rules.
:::

Three things happen here:

1. The lists are `private`. Others get an `IReadOnlyList`: look, but do not touch.
2. `OpenCount` is **calculated**. It cannot be wrong, because nobody stores it.
3. `Add` and `Complete` check before they change something.

A rule that must hold at all times is called an *invariant*. An object with private data can promise it.

{{sim bank}}

::: example Properties alone do not help
```csharp
public int OpenCount { get; set; }
public List<string> Tasks { get; } = [];
```

It looks tidier, but it is the same notebook. Anybody can write `OpenCount = 99`. And `Tasks.Add(...)` works too: you hand out the list itself, past each check.

Do not hand out data so that others change it. Offer a method that does the job.
:::

::: why
TaskFlow’s own `TaskItem` has public properties with `set`. Is this wrong? It is a compromise. Entity Framework fills these objects from the database, and the rules stand in the services. This is common, and it means that a service must not be bypassed. In lesson 8, a test takes care of this.
:::

::: mistakes
- **Storing what can be calculated.** Two places for one truth will differ one day.
- **A check in the page only.** The next caller is not a page.
- **Giving out the inner list**, “only for reading”. Use `IReadOnlyList`.
:::

## Quick check

{{ask ch11-4}}

## Explain it yourself

{{tell ch11-4}}
