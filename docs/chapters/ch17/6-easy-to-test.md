---
chapter: 17
lesson: 6
needs:
  - "7.5 keep things apart"
  - "13.2 ask for it"
---

# Code that is easy to test

Two lamps. In the first one, the bulb is welded in. To find out whether it still works, you need the whole lamp, a socket, and a dark room. In the second one, the bulb can be unscrewed, and you hold it to a battery. The makers of both lamps knew how to build lamps. Only one of them had thought of the day on which something has to be checked.

## What makes it hard

A library charges for late books: 0.20 for each working day, and at most 5.00.

```csharp
public decimal Total(string path)
{
    foreach (string line in File.ReadAllLines(path))             // needs a real file
    {
        ...
        for (var day = due.AddDays(1); day <= DateTime.Now; ...)   // another result each day
        ...
        Console.WriteLine($"{title}: {days} days late");         // where should the test look?
    }
}
```

Three things are in the way: the **file**, the **clock** and the **screen**. The rule sits between them and cannot get out.

## The same rule, free

{{code 17/LateFees/Program.cs 1-32}}

{{output latefees}}

::: rule Push the outside world to the edge
Hand in what you need, as a value: the lines, and today’s date. Give back what you have found out. Reading, looking at the clock and printing are done by somebody at the edge, in a few lines **without rules**.
:::

Michael Feathers calls a place at which a test can step in a *seam*. Here, each parameter is one.

{{sim unscrew}}

## Hard, and how to free it

| Hard to test | Better |
|---|---|
| `DateTime.Now` in the middle | Hand in the day, or a `TimeProvider` |
| `new SmtpClient()` in the method | Ask for it in the constructor, as an interface |
| `File.ReadAllText` among the rules | Read outside, hand in the text |
| A `static` variable that changes | An object of its own for each test |
| `new Random()` | Hand it in, with a fixed start value in the test |
| 200 lines with six jobs | One class for each rule (8.2) |

::: example TaskFlow was prepared
In the classes of TaskFlow, we had to change **nothing** for the new tests in this chapter. `AccountService` asks for a store, a hasher and a clock. All three can be replaced. This is the reward for Chapters 8, 12 and 13.
:::

::: why
Should you change code only for the sake of tests? It looks like this at first. But look at the new version: you could call it from a web page, with lines from a database, for any day you like. The old one could not do this. What a test needs is what every other caller would like to have, too. A test is only the first one who asks.
:::

::: mistakes
- **Making private things public** so that a test can reach them. Test through the door that others use. If this is too hard, a class wants to come out of it.
- **Two ways through the code:** `if (isTest) …`. Then you test something that nobody uses.
- **An interface for everything.** What is quick and has no connection to the outside may stay real.
:::

## Quick check

{{ask ch17-6}}

## Explain it yourself

{{tell ch17-6}}
