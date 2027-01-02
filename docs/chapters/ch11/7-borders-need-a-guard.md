---
chapter: 11
lesson: 7
needs:
  - "11.6 hide a decision"
  - "8.4 keep the promise"
---

# Borders need a guard

Between two gardens, there is a line on the map. There is no fence. In the first year, everybody knows where the line is. Then somebody takes a shortcut, because it is raining. A few years later, there is a path, and nobody remembers that there ever was a border.

## What a good door looks like

- It speaks the **language of the caller**: “word 2 of line 5”, not “letters 40 to 47”.
- It is **small**. Our lines have four members.
- It **hides** the decision. Looking at it, you cannot tell which class is behind it.
- It is **hard to use wrongly**. A wrong call is impossible, or it gives a clear message.
- It **rarely changes**.

## More than the compiler sees

The compiler checks that `NotifyAsync` takes a message and gives back true or false. It does not check what the caller relies on:

- `true` means: sent now. `false` means: this user has had it already.
- The same news is never sent twice.
- A broken channel does not stop the others.

::: rule Contract
The **contract** of a module is everything that callers may rely on, and not only the names and types. Write it down, and best of all as tests.
:::

## How strong is the fence?

| Fence | Who checks | Price |
|---|---|---|
| “Please do not do that” | A person, if he notices | Nothing. It wears away |
| A test that reads the code | Each test run | One small file |
| Separate projects | The compiler | Moving things gets slower |
| Separate programs | The network | High (Chapter 28) |

TaskFlow takes the second one in the next lesson, and the third one in Chapter 12.

{{sim erosion}}

::: example Borders follow people
In 1968, Melvin Conway observed that a system looks like the organization that built it. Three teams build a compiler with three parts. This is called *Conway’s law*.

So do not draw a border through the middle of a team, and do not give one module to two teams. For a change inside one module, a team should not have to ask another team.
:::

::: why
In which direction should the arrows point? Toward what changes **rarely**. Pages change each week, rules each month, and what a task is, nearly never. So pages may use rules, and rules may use tasks, but not the other way around. Otherwise each new color of a button could shake the base.
:::

::: mistakes
- **An interface type for each class.** The public methods of a class are a door already. You need `interface` for two real versions, for a fake in a test, or at a border between teams.
- **Changing the contract quietly.** The code still compiles everywhere, and it is wrong everywhere.
:::

## Quick check

{{ask ch11-7}}

## Explain it yourself

{{tell ch11-7}}
