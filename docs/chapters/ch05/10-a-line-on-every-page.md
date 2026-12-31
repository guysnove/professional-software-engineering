---
chapter: 5
lesson: 10
needs:
  - "5.5 hidden loops"
  - "5.8 measure at several sizes"
  - "4.10 the last change of TaskFlow"
---

# A small line on every page

At the top of each page, TaskFlow says something like “2 overdue tasks · 3 due in the next 2 days”. It is one friendly line. We measured what it costs when a user has 8,000 tasks, and it was more than all the rest of the page together.

## First measure

We wrote a test that has no right or wrong. It makes a user with n tasks, opens three pages and prints the times. Here is the result, in milliseconds, from one run on one computer:

| Tasks | The empty form “New task” | The page of one task | The task list |
|---|---|---|---|
| 100 | 9 | 14 | 28 |
| 1,000 | 52 | 79 | 146 |
| 2,000 | 69 | 96 | 223 |
| 4,000 | 67 | 97 | 255 |
| 8,000 | **167** | 240 | 504 |

The task list shows all tasks, so it is no surprise that it grows. But look at the second column. Why should an *empty form* get slower when you have more tasks?

::: idea A good question
Do not ask “is this number large?”. Ask **“should this number depend on n at all?”**.
:::

## Then find the cause

What do all pages have in common? The line at the top. This is how it got its two numbers:

{{code taskflow-ch04/TaskFlow/ViewComponents/OverdueSummaryViewComponent.cs 34-38}}

It is short, clear and right. But `GetAllAsync` loads *all* tasks from the database, with their projects and all steps of their checklists. For 8,000 tasks, the program builds tens of thousands of objects. Then it counts two numbers and throws everything away. On each page.

{{sim oneline}}

## Ask the question that you have

We do not need tasks. We need two numbers. A database can count:

{{code taskflow-ch05/TaskFlow/Services/EfTaskRepository.cs 44-53}}

`CountAsync` becomes `SELECT COUNT(*)` in SQL. The database still looks at rows, but it does so where the data is, and it sends back one number. The line at the top now needs this:

{{code taskflow-ch05/TaskFlow/ViewComponents/OverdueSummaryViewComponent.cs 34-36}}

## Measure again

| Tasks | “New task”, before | “New task”, after |
|---|---|---|
| 100 | 9 | 6 |
| 1,000 | 52 | 7 |
| 2,000 | 69 | 5 |
| 4,000 | 67 | 5 |
| 8,000 | **167** | **5** |

The column is flat now. And because the line is on each page, all pages gained.

## The price

::: why
The rule “what is overdue?” now exists **twice**: once in C#, in the class `TaskItem`, and once in the query. In Chapter 1 you saw what happens when two places have the same rule and somebody changes one of them.

We paid this price on purpose, and we protect it with a test.
:::

The test makes tasks that are due 30 days ago, yesterday, today, tomorrow, in 2 days, in 3 and in 40, each one open and done. Then it compares both versions of the rule:

{{code taskflow-ch05/TaskFlow.Tests/Integration/DueCountsTests.cs 42-46}}

::: example Why these days?
Mistakes in such rules hide at the edges. Is a task that is due *today* overdue? Is the *last* of the two days still “soon”? A test with “in 10 days” would never notice a wrong `<=`.
:::

All 75 tests pass, 74 from before and one new one.

**What is missing:** the page of one task still loads all tasks for its list “may wait for”. And the task list still shows everything. Chapter 15 cuts it into pages.

::: mistakes
- **Loading objects in order to count them.** Let the database count.
- **Repairing without measuring before and after.** Then you do not know whether it helped.
- **Forgetting what runs on each page.** Small things in the frame of a page are paid with each click.
:::

## Quick check

{{ask ch5-10}}

## Explain it yourself

{{tell ch5-10}}
