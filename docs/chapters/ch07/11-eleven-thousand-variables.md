---
chapter: 7
lesson: 11
needs:
  - "7.3 cyclomatic complexity"
  - "7.5 hidden guests, such as the clock"
---

# Case study: eleven thousand variables

In October 2013, a jury in Oklahoma had to decide about a fatal accident with a Toyota Camry. The driver had said that the car suddenly sped up. Software experts had been allowed to read the program that controls the engine. What they told the court has been quoted in many lectures since then, as a description of code that nobody can maintain.

## First, what we do not know

What caused each of the reported accidents is still disputed. Toyota had recalled millions of cars because of floor mats and pedals. Engineers of NASA had examined the electronics for the safety agency, and in 2011 they reported that they had found no electronic cause, without being able to rule one out. The jury decided against Toyota in this case, and the company then settled.

So we do **not** say that the code caused the accident. Our question is another one: what did the experts say about the *code*?

## What the experts reported

This is based on a report about the testimony in the trade magazine EDN and on the papers that Michael Barr showed, an expert for the plaintiffs:

- About **11,000 global variables**
- **67 functions** with a cyclomatic complexity above 50
- The function that calculates the angle of the throttle: **above 100**
- About **80,000 violations** of a well-known set of rules for software in cars

::: rule Global variable
A **global variable** can be read and changed from everywhere in the program. If its value is wrong, any line may have done it.
:::

Do you remember the hidden clock from lesson 5? It was *one* thing from outside that a method read without telling anybody, and it caused a mistake that stayed hidden. Now imagine thousands of them.

{{sim globals}}

## Why “above 50” is a problem

The complexity says roughly how many independent ways lead through a function. With 50, you need about 50 tests to go each way once. Hardly anybody writes them. So nobody can say for sure what the function does in each situation.

Our messy summary had 36, and it was already hard to read.

::: idea Rules need a watcher
There was a set of rules. It was not followed, and no machine stopped the work. A rule that nobody checks is only a wish. This is why TaskFlow’s automatic check now fails at the first warning.
:::

::: example What does this mean for your web app?
You do not control engines. But somebody relies on your program too: for a salary, an appointment, a medicine list. And one day somebody who has never met you must change it at 11 at night.

Ask yourself: would this person find the right place? Would a test tell them that they broke something?
:::

## What to learn from it

1. **What cannot be understood cannot be tested.** Complexity is a risk, not a question of taste.
2. **Show what a method depends on.** Parameters are visible, and global variables are not.
3. **Measure and let a machine watch.** “It feels messy” is easy to ignore. A number is not.

::: mistakes
- **“It works, so it is good.”** It worked for years, too.
- **Taking one expert’s report for the whole truth.** This was a trial, and there was another side. Read carefully who says what.
- **Thinking that only cars need care.** The amount of care depends on what can go wrong. Chapter 1 called this the right amount.
:::

## Quick check

{{ask ch7-11}}

## Explain it yourself

{{tell ch7-11}}

## Sources

- Michael Dunn, [Toyota’s killer firmware: Bad design and its consequences](https://www.edn.com/toyotas-killer-firmware-bad-design-and-its-consequences/), EDN, October 28, 2013.
- Michael Barr, [his presentation about the source code](https://homepage.cs.uiowa.edu/~tinelli/classes/181/Fall20/Papers/Barr13.pdf), 2013.
- Philip Koopman, [A Case Study of Toyota Unintended Acceleration and Software Safety](https://users.ece.cmu.edu/~koopman/lectures/2014_toyota_ua.pdf), 2014.
