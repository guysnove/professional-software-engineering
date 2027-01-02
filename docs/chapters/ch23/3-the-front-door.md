---
chapter: 23
lesson: 3
needs:
  - "23.1 reader and next step"
  - "23.2 four kinds"
---

# The front door

You are standing in front of a large building and have an appointment. There is no sign. Somewhere, a phone is ringing. You walk around the building once. If there had been another company next door with a sign that says “Entrance”, you would be sitting there by now.

## The README

A file named `README.md` in the main folder is shown by GitHub as the front page. For many people, it is the first thing that they see of your project, and for some the last.

::: rule Three answers, in this order
1. **What** is this, and for whom? One or two sentences.
2. **How** do I get it running? A few commands that really work.
3. **Where** is everything else? Links.
:::

The one of TaskFlow:

{{code taskflow-ch23/README.md 1-15}}

Below it, there is only a table with six rows: “I want to … → here.” That is all. 28 lines.

{{sim frontdoor}}

## How a README gets sick

It begins small and good. Then somebody adds a paragraph about the style of the code. Somebody else describes how to measure the speed. Each addition is useful. Nobody ever removes anything. After two years, “How do I start it?” is in ninth place, on the third screen.

So for each new paragraph, ask: does somebody need this in the **first five minutes**? If not, it gets its own page, and here one line.

## What is new?

A second page for people from outside is the *changelog*: what has changed for **me**?

| In Git | In the changelog |
|---|---|
| `Move the priority rule into PriorityRules` | (nothing. Nobody notices it) |
| `Add OverdueFilter to TaskListQuery` | Show only the tasks that are overdue |
| `Validate attempts on SmtpOptions` | TaskFlow does not start any more if the number of attempts is wrong |

What **breaks** something comes first, with the sentence “You have to …”.

::: example Does it also look nice?
Many projects have ten colorful badges, a logo, and a moving picture at the top. This is no sin. But look at it on a phone: how far do you have to scroll until it says what it is?
:::

::: why
Is a README important, if only three of us work on it? Ask the fourth one, who comes in March. Or open a project of your own that you have not touched for a year. How did you start it again? If you need more than five minutes for that, you have just found out for whom you should write it.
:::

::: mistakes
- **No word about what it is.** “This repository contains the code.”
- **Commands that used to work.** More about this in the next lesson.
- **Writing the numbers of today into it:** “41 tests”. Tomorrow, it is a lie.
:::

## Quick check

{{ask ch23-3}}

## Explain it yourself

{{tell ch23-3}}
