---
chapter: 19
lesson: 7
needs:
  - "19.5 numbers ask"
  - "7.9 an automatic check"
---

# Gates and floors

In front of a tunnel, there is a bar at a height of 3.80 meters. If a truck is too high, it hits the bar, and not the tunnel. Nobody has to stand there and measure. And nobody argues with a bar. But if it hung at 2.50 meters, all would soon drive around it.

## A gate

::: rule Quality gate
A **gate** is an automatic check that **stops** a change if something is wrong. It has to be quick, reliable, and about something that really matters. Otherwise, people learn to get around it.
:::

TaskFlow has several by now:

| Gate | Since |
|---|---|
| The code has the agreed style | Chapter 7 |
| No warnings of the compiler | Chapter 7 |
| The rules for layers and modules are kept | Chapters 11 and 12 |
| All tests are green | The C# book |
| The promise of the API is unchanged, or somebody has approved it | Chapter 15 |
| No package with a known security hole | The C# book |
| **New:** the small tests run at least 75 percent of the rules | This chapter |

## A floor is no goal

At the moment, it is 79 percent. So why 75? Because this gate should only notice if it gets **clearly worse**: somebody adds a large rule without a single test. It is a floor under your feet. It is no ceiling to which you have to climb.

```text
78.6 % of 397 lines of the business logic ran.
This is less than the floor of 90 %. Which rule has no test?
```

(We tried out with 90 whether it really stops. A gate that has never been closed is like a test that has never been red.)

{{sim heightbar}}

## What no gate can see

Is the name good? Does the test check the right thing? Did somebody solve the wrong problem? For this, you need a person. TaskFlow now has a short list for each change:

- Has each new test been red once?
- For a repaired mistake: is there a test that shows it?
- Are the edges tested, and also what must be refused?
- Have you looked at the page yourself?

::: example When is something “finished”?
Each team has its own idea of it, and usually several. So agree on a list: the examples from the requirement are tests, all gates are green, somebody else has read it, the documents are right. This is called a *definition of done*. Chapter 22 comes back to it.
:::

::: why
What if a gate is red for no reason, and the change is urgent? It will happen. Then there must be a way around it, but a **visible** one: somebody decides it, and it is written down. Afterward, repair the gate. If there is no official way, people will find a secret one. And it will stay open.
:::

::: mistakes
- **A gate that takes 40 minutes.** Then people collect changes for days, to go through only once.
- **A gate that is red now and then.** See 18.8.
- **Ten gates on the first day.** Begin with two. Add one whenever something has slipped through.
:::

## Quick check

{{ask ch19-7}}

## Explain it yourself

{{tell ch19-7}}
