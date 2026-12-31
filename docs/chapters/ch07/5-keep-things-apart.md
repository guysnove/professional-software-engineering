---
chapter: 7
lesson: 5
needs:
  - "7.3 one job for each method"
  - "6.6 a rule that can be tested with examples"
---

# Keep things apart

In a restaurant, the waiter does not cook, and the cook does not write the bill. If the menu gets a new design, the kitchen does not notice. This is not because they do not like each other. It is because each change then stays in one place.

## Four jobs in one method

The daily summary has four different jobs:

| Job | It changes when… |
|---|---|
| **Select:** which tasks are shown? | …done tasks should be hidden |
| **Calculate:** what is overdue, what is due soon? | …the rule becomes “3 days” |
| **Write:** how does the text look? | …somebody wants a friendlier tone |
| **Send:** how does it reach the user? | …you use another e-mail service |

In the messy method, the first three were mixed line by line. To change a word in the text, you had to understand the rules for the dates.

::: rule Separation of concerns
**Separation of concerns** means that each part of the code takes care of one matter. Then a change stays in one part.
:::

You know the same idea on a larger scale: in TaskFlow, controllers answer requests, repositories talk to the database, and views make HTML.

## Functions without surprises

::: rule Pure function
A **pure function** gives the same result for the same input each time, and it changes nothing outside. It does not read the clock, write to a database, or send a message.
:::

`DailySummary.Write` is pure. You give it tasks and a date, and you get a text. To test it, you need no database, no waiting and no preparation.

The colleague’s first version was not pure. It had a hidden guest: the clock.

{{code 07/Clock/Program.cs 5-13}}

Somebody asks for the summary of November 11, because the one of last week was lost. The task is due five days after that. This is not “soon”. But the first method starts at the day that you asked for, and it ends two days after the *real* today.

{{output clock}}

{{sim clock}}

As long as somebody asks for *today*, both give the same answer. That is why nobody had noticed.

::: idea Ask for what you need
If a method needs the date, let the caller hand it in. Then you can see it in the list of parameters, and a test can use any day it likes.
:::

::: example Where do the impure parts go?
A program that is only pure would be useless: it could not read or send anything. So put these parts at the edge.

1. Read the tasks from the database *(edge)*
2. Decide and write the text *(pure, easy to test)*
3. Send the e-mail *(edge)*
:::

::: why
In TaskFlow, the class `TimeProvider` of .NET stands for the clock. The app gets the real one, and a test can get one that always says “November 18”. This is the same idea for programs in which many parts need the time.
:::

::: mistakes
- **`DateTime.Now` in the middle of a rule.** The test will fail one day, for no visible reason.
- **A rule inside a page.** Then nobody can test it without opening the page.
- **A method with the name `Get…` that also saves something.** Lesson 6 comes back to this.
:::

## Quick check

{{ask ch7-5}}

## Explain it yourself

{{tell ch7-5}}
