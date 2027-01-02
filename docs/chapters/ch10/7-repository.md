---
chapter: 10
lesson: 7
needs:
  - "5.10 ask for a number, not for all tasks"
  - "C# 23 a repository hides the database"
---

# Repository: hide the right things

In a good library, you go to the desk and say: “The five newest books about bees, please.” You get five books. In a bad one, the person puts all 100,000 books in front of you and says: “Here they are. Take the ones you like.” Both gave you what you asked for.

## The shape

::: rule Repository
**Repository:** a class that gives the rest of the program its stored things, like a collection, and keeps the details of the storage to itself.
:::

TaskFlow has used this since the C# book. Martin Fowler described it in 2002. It sounds simple, and it is easy to hide the wrong things.

## Two repositories

The first one looks tidy. It fits each table, and it has just one method:

{{code 10/Repository/Program.cs 27-29}}

Both give the same five tasks:

{{output repository}}

With `GetAll`, all 1,000 rows leave the database, and the program throws 995 of them away. Nothing looks wrong: the compiler is happy, and the result is right. With a million rows, the page would be slow for five results.

With a real database and Entity Framework, you can see it in the SQL. We ran both versions:

```text
GetAll():      SELECT Id, Done, Title FROM Rows
FirstOpen(5):  SELECT Id, Done, Title FROM Rows WHERE NOT Done ORDER BY Id LIMIT 5
```

{{sim desk}}

## When it earns its place

- **It enforces a rule.** In TaskFlow, each query begins with “the tasks of *this* user”. No page can forget it, because no page writes queries.
- **It names real questions:** `FirstOpen(5)`, `CountUnreadAsync`. And it lets the *database* do the work.
- **Tests can use one in memory.**

If it does none of these things, it is only one more layer. The `DbSet` of Entity Framework is already a kind of repository.

::: example `IEnumerable` and `IQueryable`
`GetAll()` gives back an `IEnumerable`. From this moment on, each `Where` runs in your program.

If it gave back an `IQueryable`, the database could still filter. But then each page would write its own queries again, and the repository would hide nothing.
:::

::: why
Does the clear repository not grow with each new question? Yes, slowly. TaskFlow’s repository for notifications has five methods, and each one is really used. This list is useful: it shows what your program wants from the database. If it has fifty methods, it is time to split it.
:::

::: mistakes
- **One general repository for all tables**, because it looks reusable.
- **Methods that only pass on a call** and add nothing.
- **“We might change the database some day”** as the only reason. It is rare, and then the repository is the smallest problem.
:::

## Quick check

{{ask ch10-7}}

## Explain it yourself

{{tell ch10-7}}
