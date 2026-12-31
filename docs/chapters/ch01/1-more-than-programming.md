---
chapter: 1
lesson: 1
needs:
  - "C# 7 how an `if` chooses between two paths"
---

# More than programming

It is Friday afternoon in an online shop. A manager asks a developer: “Orders above $50 are shipped for free. Can you raise that to $60?” The developer searches for `50`, changes it to `60`, runs the program once, and goes home. On Monday, angry customers call. Their invoice says “shipping: free”, but they had to pay for it.

## What went wrong?

The number 50 was in the program twice. One place worked out the price. The other place wrote the text on the invoice. The developer changed only one of them.

Try it yourself. Move one limit and leave the other one where it is.

{{sim tworules}}

Look at what was *not* wrong. The developer could program. The code compiled and ran. The mistake was around the code:

- Nobody knew that the rule was written in two places.
- Nobody asked how this change could go wrong.
- No test noticed that the two places disagreed.

This story is invented, but BrightCart, the program that you will examine in lesson 7, has exactly this double rule.

## Programming and engineering

::: rule Software engineering
**Software engineering** is building software that keeps working, correctly, safely and at a reasonable cost, while people, requirements and time change it.
:::

**Programming** means writing instructions that a computer can follow. Engineering includes programming. It adds the work that keeps those instructions useful: understanding the problem, choosing a design, testing, reviewing, publishing, watching the running program, and changing it safely years later.

The book *Software Engineering at Google* says it in one short line: “Software engineering is programming integrated over time.” *Integrated* is a word from mathematics. Here it means that you add up everything that happens over the whole life of the program.

{{fig 01-around | A large box named software engineering with a smaller box named programming inside it. Around the inner box are the words time, people and risk. | Engineering does not replace programming. It surrounds it.}}

| | Programming | Software engineering |
|---|---|---|
| **Goal** | Make it work today | Keep it working while it changes |
| **People** | Often one person | Often a team, and the team changes |
| **Result** | The code | The code, its tests, its documents, and the way it is published and watched |
| **Success** | It gives the right output | People can trust it, change it and run it |

## Three forces: time, people and risk

Why does a small program become an engineering task? Usually because one of these three grows.

**Time.** A program often lives longer than its author expected. Meanwhile, its libraries get new versions, laws change, and the business changes its rules.

**People.** More users, more data and more developers put pressure on a design. Looking through a list of 10 tasks one by one is quick. With 10 million tasks, the same search can be far too slow. You will measure this in Chapter 5.

**Risk.** Some programs handle money, health data or safety. A mistake can hurt someone. So somebody has to ask early: how can this fail, and what happens then?

::: example A script that lives for ten minutes
You write a script that renames 200 photos on your own laptop. You run it once and delete it.

How much engineering does it need? Very little. It has one user and a short life. Copy the photos first, because losing them is the real risk. Then run it.
:::

::: example A program that pays salaries
The same number of lines, but it pays 300 people every month. It will run for years, other developers will change it, and a mistake costs real money.

This program needs tests, a review by a second person, a record of every payment, and a plan for the day when something fails.
:::

Too little engineering is a mistake. Too much is a mistake too. The skill is to choose the right amount for the time, the people and the risk.

## Questions to keep asking

Experienced engineers ask questions like these so often that it becomes a habit. You will meet them again in every part of this book.

- What am I assuming, and have I checked it?
- How can this fail, and what happens then?
- How will I test it?
- Will the next developer understand it? That may be you, in six months.
- What happens when the rules change?
- Is this the simplest solution that is good enough?

::: mistakes
- **“It ran once, so it works.”** One run tests one path. The Friday change ran once too.
- **“Engineering means more documents and meetings.”** It means matching your care to the risk. For a small script, that can be one minute of thinking.
- **“I am the only one who will read this code.”** Perhaps. But in six months, you will have forgotten the details, so you are a new reader too.
:::

## Quick check

{{ask ch1-1}}

## Explain it yourself

{{tell ch1-1}}

## Sources

- Titus Winters, Tom Manshreck and Hyrum Wright, [Software Engineering at Google](https://abseil.io/resources/swe-book/html/ch01.html), chapter 1. The book is free to read online.
