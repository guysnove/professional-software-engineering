---
chapter: 14
lesson: 10
needs:
  - "9.6 add, move, remove"
  - "C# 24 migrations"
---

# Rebuild under traffic

A bridge must be renewed, and 20,000 cars drive over it each day. Nobody closes it for a year. A second bridge is built next to it. Then the cars move over, lane by lane. At the end, the old one is taken down. With tables that are in use, you work in the same way.

## One step too large

The column `Due` contains a date. Users want a time as well, so it shall become `DueAt`. The quick way: rename the column, and install the new program.

But for some minutes, the old program is still running on the second server. It asks for `Due`, and this column no longer exists. Each page fails. And if the new program has a mistake, you cannot go back.

::: rule Expand and contract
Change a table in use in small steps, each of which fits the old **and** the new program: **add** the new, **fill** it, **move** the readers, and **remove** the old at the very end.
:::

| Step | The table | The program |
|---|---|---|
| 1 | Add `DueAt`, may be empty | Still uses `Due` |
| 2 | | New version: writes **both**, reads `Due` |
| 3 | Fill `DueAt` in the old rows | |
| 4 | | New version: reads `DueAt`, and still writes both |
| 5 | | Writes only `DueAt` |
| 6 | Remove `Due`, some weeks later | |

After each step, everything works, and you can go back one step. It is the same idea as in lesson 9.6, only with data.

{{sim bridge}}

## Filling many rows

Step 3 changes perhaps 50 million rows. In a single statement, this is one huge transaction. It blocks others for a long time, and if it fails at the end, everything is taken back. Better: a thousand rows at a time.

```sql
UPDATE Tasks SET DueAt = Due || ' 23:59'
WHERE Id IN (SELECT Id FROM Tasks WHERE DueAt IS NULL AND Due IS NOT NULL LIMIT 1000);
```

Repeat it until nothing is left to do. If the computer stops in between, simply start again: the finished rows are no longer found. Something that you can repeat without harm is called **idempotent**.

::: example Before a migration in production
1. Read it, and read the SQL: `dotnet ef migrations script`.
2. Try it on a **copy of the real data**. An empty table forgives everything.
3. Make a backup, and try whether you can restore it.
4. Ask: does the **old** program still work with the new table?
:::

::: why
Six steps for one renamed column? For your own small program, no: close it for five minutes at night, and do it in one step. The long way is for programs that must not stand still. It costs more work and no downtime. Ask first what five minutes really cost.
:::

::: mistakes
- **A new required column for a table with rows.** What shall stand in the old ones?
- **Removing the old column in the same release.** If you must go back, its data is gone.
- **A new constraint on old data.** Somewhere, there is a row that breaks it. Look for it first.
:::

## Quick check

{{ask ch14-10}}

## Explain it yourself

{{tell ch14-10}}
