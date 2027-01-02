---
chapter: 17
lesson: 1
needs:
  - "1.8 pinned behavior"
  - "9.2 small steps"
---

# The courage to change something

A climber puts a hook into the rock every few meters. It makes him slower. But if he slips, he falls two meters and not two hundred. And because he knows this, he dares to try the difficult moves. Without hooks, he would stay where it is easy.

## What a test is good for

A test is a small program that checks another program, as often as you want. Most people think of finding mistakes. But that is only the beginning:

::: idea Tests give you courage
The greatest use of a test comes later: you change something, and a few seconds afterward, you **know** whether you have broken something else.
:::

Code without such a net gets old in a strange way. Nobody dares to touch it. So people build around it, and it gets worse, and then people dare even less.

## The earlier, the cheaper

| Who finds the mistake | How long it takes until it is repaired |
|---|---|
| The compiler, while you are typing | Seconds |
| A small test, right after that | A minute. You still know what you were doing |
| A colleague, the next day | An hour. You have to think your way in again |
| A user, in three weeks | Days, and some trust |

These are rough values. But you know the order from your own experience.

{{sim hooks}}

## And what else?

- **A test explains.** “A coupon is valid on its last day” is a rule that is checked each day. A comment would be out of date at some point.
- **A test advises.** Is something hard to test? Then it usually does too much, or it fetches its helpers itself. You learn this early.
- **A test narrows it down.** “Ten pens are 10 percent cheaper: expected 9.00, but got 10.00.” Now you know where to look.

::: example Every chapter needed it
In Chapter 12, we took TaskFlow apart into four projects, and moved 60 files. In Chapter 14, we rebuilt how it saves data. Without the tests, we would have had to click through the whole program after each step. We would have stopped after the third one.
:::

::: why
Does writing tests not take twice as long? It takes longer, at first. But what do you do without them? You start the program, sign in, create a task, click, and look. This is a test, too. You do it ten times, and the next day, nobody can repeat it. Writing it down takes as long as doing it by hand three times.
:::

::: mistakes
- **“We will write the tests at the end.”** At the end, there is never time, and the code is hard to test.
- **Believing that green means “no mistakes”.** It means: what was *asked* is right.
:::

## Quick check

{{ask ch17-1}}

## Explain it yourself

{{tell ch17-1}}
