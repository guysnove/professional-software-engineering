# Plan: teams

**Goal:** Brightside misses fewer dates on shared work. The reasons and the requirements are in [teams and notifications](../requirements/teams-and-notifications.md), the stories in [backlog.csv](backlog.csv).

## The order

The list is in the order in which we build. It begins with what we know least about (T1), and nobody can give a task to others before we can keep it private (T3 before T4).

| Step | Goal | Stories | Points |
|---|---|---|---|
| 1 | Two people can be in one team | T1, T2 | 7 |
| 2 | What belongs to a team stays in the team, and can be given to somebody | T3, T4 | 10 |
| 3 | Everybody notices it, and the lead sees everything | T5, T6, T7 | 14 |

Until the end of step 2, teams are switched off for everybody except us.

## When will it be finished?

We have not measured any steps yet, so this is a guess. `dotnet run tools/forecast.cs 8 10 13` plays it through: probably after 3 steps, and very probably after 4. After step 1, we know more, and replace the guess by what we have measured.

## Story T3: only members see the tasks of a team

As the owner of the studio, I want only members to see the tasks of a team, so that client work stays private.

- Sam is a member. He sees the tasks of the team in his list and in his search.
- Joe is not a member. He opens the address of a team task and gets 404, exactly as for a task that does not exist.
- Joe searches for a word in its title. He finds nothing, and the number of results does not give it away either.
- Sam leaves the team. From this moment on, the same holds for him as for Joe.

## What could go wrong

| What | What we do about it |
|---|---|
| Somebody sees tasks of a foreign team | T3 before T4, tests that play Joe, and the switch stays off until then |
| The data does not fit as we think | T1 first, with two ways on paper and one tried out |
| Somebody uses invitations to send junk mail | At most 10 invitations a day for each user, and no free text in them |
