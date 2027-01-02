---
chapter: 1
lesson: 2
needs:
  - "1.1 what engineering adds to programming"
---

# What makes software good

Ask five people whether a program is good, and you may get five answers. “It never crashes.” “It is fast.” “I can change it without fear.” “It does what I need.” They are all talking about quality, but about different parts of it. If you do not name the part, it is hard to aim for it, and hard to check it.

## Four core qualities

::: rule Quality attribute
A **quality attribute** says how well a program does its job. Examples are correctness, maintainability, reliability and performance.
:::

| Quality | The question it asks | How you can check it |
|---|---|---|
| **Correctness** | Does it do what it should, and not only for the one input that you tried? | Tests, reviews, real examples from users |
| **Maintainability** | Can people understand the code and change it safely? | How long does a normal change take? How often does it break something else? |
| **Reliability** | Does it keep working? If it cannot, does it say so clearly? | Count the errors. Make a part fail on purpose, and look at what happens. |
| **Performance** | Is it fast enough, with the real amount of data and users? | Measure it, and compare the result with a goal. |

The last column matters most. A quality that nobody can check is only a wish.

The Friday change from lesson 1 shows that maintainability was poor: a change of one number broke something else.

There are more qualities. This book returns to five of them: **security** (Chapter 20), **testability** (Chapters 17 to 19), **scalability**, which means coping with growth (Chapter 27), **observability**, which means seeing what the running program does (Chapter 29), and **usability** for all people, including those who use a keyboard or a screen reader. The C# book, chapter 14 introduced that last one.

## “Fast” needs a number

::: example Is three seconds slow?
TaskFlow’s list page takes 3 seconds to open. Is that a performance problem?

You cannot say yet. If the goal is “95 of 100 requests take less than 1 second”, then yes. If the page is a report that one person opens once a month, perhaps not.

You also need the conditions. How much data was there? How many users? Which network?
:::

Without a goal and a measurement, “fast” and “slow” are only opinions.

## Qualities pull against each other

It would be nice to have the most of everything. Often you cannot, because more of one quality costs some of another.

Here is an example. You will build something like it in Chapter 27. TaskFlow asks the database for the task list every time somebody opens the page. A **cache** is a copy that is kept for a short time, so the page can use the copy and skip the database. That makes pages faster. But the copy can be out of date.

{{sim cache}}

| | Always ask the database | Keep a copy for a while |
|---|---|---|
| **Speed** | Slower when many people visit | Usually faster |
| **Freshness** | Shows the newest data | Can show old data |
| **Code** | Less code | More code and more to test |

Neither side is best in general. A news site may accept a copy that is 30 seconds old. A page that shows your bank balance probably should not, unless it tells you how old the number is.

::: why
More qualities compete for the same limited things: time, memory, money and attention. A cache spends memory and freshness to buy speed. A second check of every payment spends time to buy safety. So a better question than “is it good?” is “which quality matters most *here*, and what will we give up for it?”
:::

::: mistakes
- **Improving speed without a measurement.** You may add complicated code to a part that was fast enough.
- **Saying “high quality” in a plan.** It sounds good, but two people will understand it in two ways. Name the quality and the number.
- **Believing that reliable means “never fails”.** Machines and networks do fail. A reliable program limits the damage and says clearly what happened.
:::

## Quick check

{{ask ch1-2}}

::: own
Choose an app that you use every day. Which quality matters most for it? Which quality does it give up a little? Write one sentence that starts with “I would accept less …, because …”.
:::

## Explain it yourself

{{tell ch1-2}}
