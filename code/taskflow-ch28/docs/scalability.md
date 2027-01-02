# What if more people come?

## Today

One copy of TaskFlow on one computer. Measured on January 2, 2027 (conditions as in [performance](performance.md)): about 200 lists in a second for a user with 2,000 tasks. We need fewer than 5.

## The calculation

2,000 people who are working with it, 4 pages a minute each, 3 times as many at 9 o’clock: 400 pages a second. One copy should not do more than 60 percent of what it can, so 120. That makes 4 copies, and one in reserve: 5. All of these numbers are estimates.

## What the small memory for the menu brings

`RememberedDueCounts`, 5 users, measured twice without and twice with it:

| Page | Without | With | |
|---|---|---|---|
| Notifications | 1,481 and 1,434 a second | 1,959 and 1,903 | About a third more |
| The list | 205 and 203 | 209 and 216 | No difference that we can be sure of |
| Projects | 1,396 and 720 | 1,055 and 992 | We cannot tell. The measuring itself varied too much |

The price: if something changes the tasks from outside, the numbers in the menu are old for up to 30 seconds.

## An experiment: two copies

`docker compose -f compose.yaml -f compose.two.yaml up --build` starts two copies, which share a volume.

| | What we saw | What would be needed |
|---|---|---|
| Signing in | Works with both, because the keys are in the common volume | Keys in a common place |
| The menu | A new task, and the other copy did not know it for up to 30 seconds | A common memory such as Redis, or live with it |
| The limit of the API | 25 of 25 requests came through, and not 20. Each copy counts for itself | Count in a common place, or at the proxy |
| The database | Works only because both are on **one** computer | A database server |
| E-mails that are waiting | Were in the memory of one copy | Solved in chapter 28: the outbox. Each e-mail is taken by one copy only |
| Reminders | Both copies look for them. Only the key in the database prevents two messages | One copy does it, or a lock |

**Decision:** we stay with one copy ([decision 3](decisions/0003-one-copy.md)).
