---
chapter: 14
lesson: 4
needs:
  - "4.7 search by halves"
  - "5.3 how work grows"
---

# A sorted copy

You look for the word “transaction” in this book. You could read it from the first page to the last. Or you open the glossary: sorted by letters, each word with a place. The glossary costs paper, and it must be updated when something changes. But it turns an afternoon into ten seconds.

## Without and with

TaskFlow asks on each page: “How many open tasks of *this* user are overdue?” Let us take 200,000 tasks of 2,000 users, and count how many rows we must look at:

{{code 14/Index/Program.cs 5-22}}

{{output index14}}

The same answer, with 64 rows in place of 200,000.

::: rule Index
An **index** is a sorted copy of one or more columns, with pointers to the full rows. The database finds the first match by halves and then reads on from there.
:::

In a real database, it is a tree with many branches, a so-called B-tree. The idea is the one of the search tree in Chapter 4. It stays sorted when rows come and go.

We measured the same with SQLite:

| | Plan of the database | Time for one query |
|---|---|---|
| Without an index | `SCAN Tasks` | 5.5 ms |
| With an index | `SEARCH Tasks USING INDEX … (UserId=? AND Due<?)` | 0.02 ms |

More than 250 times as fast. (On our computer. On yours, the numbers are different.)

## The order of the columns

The index is sorted by user **first**, and **then** by date. So all tasks of Ana stand together, and inside, they are sorted by date. The other way around, the tasks of Ana would be spread over all days.

- First the columns that you compare with `=`.
- Then the one with `<`, `>` or “between”.

{{sim phonebook}}

::: example Ask the database
Write `EXPLAIN QUERY PLAN` in front of a query, and SQLite does not answer it but tells you **how** it would:

- `SCAN`: it reads all rows.
- `SEARCH … USING INDEX`: it uses an index, and the brackets say for which conditions.

Other databases have the same under similar names. Do not guess. Ask.
:::

::: why
Why not an index on each column, if it is so good? Because each one is a copy that must be kept in order. Adding a task then means writing into the table *and* into five indexes. An index pays off if a question is asked often and the table is large. For 50 rows, reading all is quickest.
:::

::: mistakes
- **`WHERE upper(Name) = 'ANA'`** with an index on `Name`. The index is sorted by names, and not by what `upper` makes of them.
- **Forgetting that each foreign key is a common question:** “all steps of this task”. Entity Framework creates these indexes for you.
- **Testing the speed with ten rows.** Everything is fast with ten rows.
:::

## Quick check

{{ask ch14-4}}

## Explain it yourself

{{tell ch14-4}}
