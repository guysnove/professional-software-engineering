# May version 1.1.0 be released?

**Yes, for what it is meant for:** one person or a small company, one server, a few thousand tasks for each user.
Checked on January 2, 2027. For more than that, read [what it cannot do](#what-it-cannot-do) first.

## What a machine has checked

`sh tools/review.sh`, 14 claims, a little under two minutes:

```text
ok       builds without a warning           0 Warning(s)
ok       has one style                      nothing to change
ok       does what the tests say            Failed: 0, Passed: 272
ok       works in a real browser            Failed: 0, Passed: 1
ok       the rules are tested               75.2 % of 440 lines of the business logic ran.
ok       what is built has a test           45 of 52 requirements have a test. The others are not built yet
ok       the documents lead somewhere       35 documents, 68 links, 0 broken
ok       no known holes                     5 of 5 projects have no package with a known hole today
ok       can be delivered                   1.1.0 is healthy
ok       answers after the delivery         5 of 5 are right
ok       a new user gets through            5 of 5 are right
ok       a bad version takes itself back    1.1.0 is back, and healthy
ok       a backup can be made               Saved: …/taskflow-20270102-175820
ok       and brought back                   destroyed, and 1 account(s) brought back
```

## What people have looked at

| Area | What we claim | Evidence |
|---|---|---|
| Requirements | We know what it should do | [The list](requirements/current.md). Each line has a test |
| Structure | Nobody can quietly go around the layers | `LayerRulesTests`, `ModuleRulesTests` |
| Data | It stays right if two people click at once | `DependencyRaceTests`, unique indexes |
| API | It does not change by accident | `Api.approved.txt` |
| Errors | One thing that fails does not pull down the rest | `SlowMailTests`, `OutboxTests` |
| Security | We know who could do what | [The threat model](security/threat-model.md), `SecurityReviewTests` |
| Speed | 95 of 100 lists within 100 ms, for 2,000 tasks | [Measured](performance.md): 50 ms, warm |
| Operation | Somebody is told if it is down | [Exercise](incidents/2027-01-02-stuck-emails.md), [instructions](operations.md) |

## What we found while checking

1. **There was no backup.** In the instructions, it said that one should be brought back each month. Nobody had built it. Now there is one (`Deploy/backup.sh`), and the review destroys the data and brings it back.
2. **A green line that was not true.** The first version of `review.sh` said “ok, each requirement has a test”. 7 of 52 had none. They belong to the teams, which are not built yet. The line now says exactly this, and turns red if something that **is** built has no test.
3. **The list seemed to be three times slower** than in chapter 26. It was not: we had measured right after the start ([cold and warm](performance.md#cold-and-warm)).

## What it cannot do

| Limit | Why this is all right now | Look again when |
|---|---|---|
| Only one copy can run | One is enough for many times our users ([decision 3](decisions/0003-one-copy.md)) | It must go on running while the server is being repaired |
| Up to one day can be lost if the disk breaks | For tasks, we accept this for now | Somebody says that a day is too much |
| It has never run on a real server with real people | We have none. The delivery was tried on a fresh computer and in containers | On the first day. Then look each hour |
| The alarms for many errors and slow pages need a collector | The other three work | There is a second program to look after |
| Only 75 % of the lines of the rules are run by the quick tests | The slower ones run more of them | It falls below 75: then the build turns red |
| Teams | Planned, and not begun | The people who use it choose this next |
| The open [debts](tech-debt.md): D-2, D-6, D-8 | Each one is small, and has a date or a reason | The next change in this place |

## Who decides?

The review does not release anything. It is for the one person who says yes or no, and who will also be called at night.
