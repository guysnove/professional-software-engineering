# How fast is TaskFlow?

## What we want

The requirements `NFR-SPEED-1` to `NFR-SPEED-4` in [the list](requirements/current.md). A wish such as “fast” is none: it must say with how much data, for how many users, and how it is measured.

## How we measure

| | |
|---|---|
| The program | Built with `-c Release`, environment `Production`, no container |
| The data | One user with 2,000 tasks, with three steps each: `tools/seed.cs`, the same ones each time |
| The load | `tools/load.cs`: 1 or 5 users, who ask again at once. 3 seconds to warm up, 8 seconds measured. Right after a start, **run it three times and throw the first two away** (see below) |
| The computer | A rented one with 2 processors. The load comes from the same computer |

```text
dotnet run tools/seed.cs TaskFlow/taskflow.db ana@example.com 2000
dotnet run -c Release tools/load.cs http://127.0.0.1:5000 ana@example.com /tasks 5 8
```

For this, TaskFlow is started with `RateLimits__SignInPerMinute=1000`. **Numbers from another computer cannot be compared.** Measure before and after on the same one, on the same day. And never do it with the real server or real data.

## January 2, 2027

| Page | Users | Before: a second | p95 | After: a second | p95 |
|---|---|---|---|---|---|
| The list | 1 | 14 | 84 ms | 84 | 16 ms |
| The list | 5 | 21 | 396 ms | 141 | 56 ms |
| One task | 1 | 52 | 50 ms | 128 | 12 ms |
| One task | 5 | 84 | 107 ms | 240 | 34 ms |
| Projects (not changed) | 5 | 1,156 | 8 ms | 1,318 | 7 ms |

The last row was not touched. Its difference shows how much the measuring itself varies.

**What we found:** for the list, 6,000 steps were loaded and turned into objects, and 2,000 rows were built and sent (1.9 MB). For one task, all tasks were loaded completely, in order to show their titles in a field.

**What we changed:** 50 tasks on a page. The steps of these 50 are counted by the database, in one query. The field gets only numbers and titles. Memory for each list: about 25 MB before, about 3 MB after.

## Cold and warm

January 2, 2027, chapter 30. TaskFlow was started, and then the list was measured four times in a row, with 5 users:

| Run | A second | p95 |
|---|---|---|
| 1 | 59 | 138 ms |
| 2 | 115 | 79 ms |
| 3 | 186 | 49 ms |
| 4 | 177 | 50 ms |

The same program, the same data. .NET first translates each method quickly, and later again, more thoroughly, if it is used often. Until then, TaskFlow is about three times slower. Whoever compares a cold measurement with a warm one finds a mistake that does not exist.

## Not done

- Searching and sorting still load all tasks of a user. That is fine for 2,000, and not for 50,000.
- The field “may wait for” still contains all titles (150 KB).
- Nothing warns us if it gets slower. The tests only check that the steps are counted with one query.
