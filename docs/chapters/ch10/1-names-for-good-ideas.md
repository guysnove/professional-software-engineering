---
chapter: 10
lesson: 1
needs:
  - "8.3 add, do not edit"
  - "1.5 each choice has a price"
---

# Names for good ideas

Two carpenters talk about a corner of a cupboard. “Dovetail?” “No, a simple butt joint, it is only the back.” A dozen words, and both know exactly what will be built, how strong it will be, and how long it will take. A beginner would need half an hour of drawing. The names carry a whole experience.

## What a pattern is

::: rule Design pattern
A **design pattern** is a proven answer to a problem that comes up again and again. It has a name, and you build it in your own way, in your own code.
:::

It is not a library that you install, and not code that you copy. It is a *shape*.

The idea comes from buildings. The architect Christopher Alexander published *A Pattern Language* in 1977. Ten years later, Kent Beck and Ward Cunningham tried the idea with programs. In 1994, Erich Gamma, Richard Helm, Ralph Johnson and John Vlissides described 23 patterns in the book *Design Patterns*. People often call the four authors the “Gang of Four”.

## The four parts

Each pattern has four parts. Here is the one from Chapter 8 that had no name there, the exchangeable discount rules:

| Part | Example |
|---|---|
| **Name** | Strategy |
| **Problem** | There are several ways to do one job, and more will come |
| **Solution** | One interface, a class for each way, and code that holds one of them |
| **Price** | More types, and one more jump for the reader |

::: idea Read the price first
Most people remember the solution and skip the price. But the price tells you when the pattern is the *wrong* answer.
:::

You have met others already, without their names:

| In Chapter 8 | Name of the pattern |
|---|---|
| A class that makes a foreign payment service fit our interface | Adapter |
| A wrapper that writes a log and then calls the real one | Decorator |
| “All notifiers”, which looks like one | Composite |

{{sim parts}}

::: example What a name saves
“Put the log into a decorator around the sender.” One sentence in a review. Without the word: “Write a class with the same interface, give it the real sender in the constructor, write the log, and then call the method of the real one.”
:::

::: why
Why do we not simply invent an answer each time? You can, and often you would arrive at the same shape. But with the name come the experiences of others: which mistakes are typical, and when it is not worth it. And you will read the code of others. ASP.NET Core is full of these shapes.
:::

::: mistakes
- **Starting with the pattern.** “Where can I use an observer?” is the wrong question. Start with the problem.
- **Learning 23 patterns by heart.** Six or seven cover most of your days. Look up the rest when you meet them.
- **Copying the drawing from the book exactly.** C# has tools that did not exist in 1994. A function is often enough.
:::

## Quick check

{{ask ch10-1}}

## Explain it yourself

{{tell ch10-1}}
