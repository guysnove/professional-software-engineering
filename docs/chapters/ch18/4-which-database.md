---
chapter: 18
lesson: 4
needs:
  - "14.3 the last guard"
  - "17.7 a fake"
---

# Which database?

You want to know whether a bridge holds a truck. So you build a model from cardboard and drive a toy truck over it. It holds. What do you know now? That cardboard holds toys. For some questions, this is enough. For this one, it is not.

## A list is no database

{{code 18/TwoStores/Program.cs 1-25}}

{{output twostores}}

The simple list accepts the same address twice. The database does not, because it has a unique index (14.3). A test with the list would be green, and would prove the opposite of the truth.

::: rule The same kind of database
Test the gap to the database with the **same kind** of database that runs in production.
:::

{{sim bridge18}}

## The choice

| You take | Real SQL? | Good for | Be careful |
|---|---|---|---|
| A list, or a fake | No | Small tests of rules (17.7) | Knows no indexes, no SQL |
| Entity Framework “InMemory” | No | | Microsoft advises against using it for tests |
| SQLite in memory | Yes | Quick tests of repositories | Lives only as long as the connection |
| SQLite in a file | Yes | The whole app. TaskFlow does this | Delete it afterward |
| The real server in a container | Yes | If production uses PostgreSQL or SQL Server | Needs Docker (Chapter 25), and a few seconds |

TaskFlow uses SQLite in production, too. So for TaskFlow, SQLite is not a model, but the real thing. As soon as it moves to another database, the tests have to move with it.

::: example What the in-between solution hides
Entity Framework can run a query against “InMemory” in C#. The same query may fail with the real database, because it cannot be translated into SQL. The tests are green, and the first user sees an error.
:::

::: why
Is this not slow? Less than you think. TaskFlow starts an app with its own file for each test class, runs all migrations, and throws it away afterward. All 189 tests, including one with a browser, take 18 seconds. An empty SQLite file is created in no time, and the computer runs several classes side by side.
:::

::: mistakes
- **One common test database on a server** for the whole team. Everybody disturbs everybody.
- **A copy of the real data.** There are names and addresses of real people in it. They do not belong on your computer.
- **Skipping the migrations** and creating the tables directly. Then nobody tests the migrations, until the day on which they have to work.
:::

## Quick check

{{ask ch18-4}}

## Explain it yourself

{{tell ch18-4}}
