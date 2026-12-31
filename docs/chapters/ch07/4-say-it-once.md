---
chapter: 7
lesson: 4
needs:
  - "1.7 one rule in two places"
  - "7.3 small methods"
---

# Say it once

In Chapter 1, a rule for free shipping stood in two places. Somebody changed one of them, and the price and the invoice no longer agreed. Now look at lines 30 and 31 of the messy method: the order of the priorities is written there twice. Today both are equal. How long will that last?

## Knowledge, not lines

::: rule Do not repeat yourself
Each piece of **knowledge** should be in one place in the program. When it changes, you change it once.
:::

This rule is known as **DRY** and comes from the book *The Pragmatic Programmer* by Andrew Hunt and David Thomas. Note the word *knowledge*. It does not speak of lines that look alike.

In the clean version, the order of the priorities has one home:

{{code 07/After/Program.cs 56-56}}

And so does the number of days that count as “soon”:

{{code 07/After/Program.cs 16-16}}

So the change from two days to three, which cost an afternoon, is one digit now.

{{sim drift}}

## Not everything that looks alike is alike

| You see | What to do |
|---|---|
| The same **rule** in two places | Put it in one place now |
| Similar code for the **third** time | Now you can see what is really common. Put it in one place |
| Two pieces that look alike but change for **different reasons** | Leave them |
| Repetition in **tests** | Often fine. A test should be readable from top to bottom |

::: example Two sections, one frame
The sections “overdue” and “due soon” look nearly the same. Should they share all of their code?

They share the *frame*: a heading with a number, and then one line for each task. That is `AddSection`. But each one brings its own *line*: “2 days late” is not the same as “tomorrow”. If the overdue tasks get a red sign one day, only one of them changes.
:::

::: why
What is so bad about joining two things that only look alike? At first, nothing. Then one of them needs a small exception, and you add a parameter: `Write(..., isInvoice: true)`. Then another one. After a year, the shared method is full of questions about who is calling. Repetition would have been cheaper.
:::

::: mistakes
- **Copy, paste, change one word.** It is quick today. Think about who will find both places in a year.
- **Joining after the second time, just because it looks alike.** Wait until you know why it is alike.
- **A rule in the code and again in the text of a page.** “Free shipping from $50” is knowledge too.
:::

## Quick check

{{ask ch7-4}}

## Explain it yourself

{{tell ch7-4}}
