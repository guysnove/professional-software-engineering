---
chapter: 14
lesson: 8
needs:
  - "14.4 ask the database for its plan"
  - "5.10 a line on every page"
---

# Does it use the index?

On each page of TaskFlow, the menu says “1 overdue task”. In Chapter 5, we took care that the database counts, and not the program. But *how* does it count? There is an index for the user and one for the date. Is one of them good for the question, or is half of the work still hidden there?

## A test that reads the plan

The test lets the real repository ask its question, catches the SQL, and asks SQLite for the plan:

{{code taskflow-ch14/TaskFlow.Tests/Integration/QueryPlanTests.cs 14-26}}

It failed:

```text
String:    "SEARCH t USING INDEX IX_Tasks_UserId (Use"···
Not found: "(UserId=? AND Due"
```

SQLite finds the tasks of this user with an index. Then it goes through *all of them*, one by one, and looks at the date. For 30 tasks, nobody notices. For somebody with 8,000 tasks, each page pays for it.

## The repair

One line, with the column for `=` first and the one for the range second:

{{code taskflow-ch14/TaskFlow.Infrastructure/Data/TaskFlowDbContext.cs 32-32}}

Entity Framework made a *migration* from it, a change of the tables that can be repeated. It contains two steps:

{{code taskflow-ch14/TaskFlow.Infrastructure/Migrations/20270102132907_IndexForUserAndDate.cs 13-20}}

The old index for the user alone is gone. Why? An index for user **and** date can answer each question about the user as well, just as a phone book sorted by last name and first name also finds all Smiths.

{{sim planreader}}

::: rule Guard the speed of important queries
For a query that runs on each page, let a test check the **plan**. A time depends on the computer and the day, but the plan does not.
:::

::: example What the test protects
In a year, somebody cleans up the indexes: “Is this one still needed?” He deletes it. All pages still work, and all numbers are right. Only this test turns red, and it says why.
:::

::: why
Should there be such a test for each query? No. Most queries are rare, or their tables are small. We have exactly one: for the query on each page. If you find a slow one some day, repair it, and then ask whether it deserves a guard.
:::

::: mistakes
- **Adding an index without looking at the plan.** Perhaps it is never used.
- **Changing a migration that others have already run.** Write a new one.
- **Not reading the migration.** It is code that changes real data. Read it, just like any other code.
:::

## Quick check

{{ask ch14-8}}

## Explain it yourself

{{tell ch14-8}}
