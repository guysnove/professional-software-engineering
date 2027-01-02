# Proposal: how does a task belong to a team?

**In short:** A task gets a field for its team, and the rule “who may see this task?” moves to **one** place. This costs about three days before the first team can be seen. In exchange, we cannot forget the rule somewhere.

Status: open for questions. Belongs to story T1 in [the plan](../planning/teams.md).

## The problem

At the moment, a task belongs to one user. “Is it mine?” is asked at five places, in three classes of `TaskFlow.Infrastructure/Data`: for tasks, for steps, and for tasks that wait. If we add “… or is it my team’s?” at each place, one will be forgotten. Then somebody sees foreign tasks.

## What it should do, and what not

- Members see the tasks of their team. For everybody else, they do not exist (NFR-PRIV-1).
- Somebody who leaves the team loses access at once.
- **Not** now: rights for single tasks, or a task in two teams. Maya does not need them.

## Three ways

| | A. A field for the team | B. A list “who may see what” | C. A filter in Entity Framework |
|---|---|---|---|
| The idea | `TaskItem.TeamId`, and one method `VisibleTo(user)` | A table with task and user | The database context adds the rule to each query by itself |
| Somebody joins or leaves | Nothing else to do | Change the rows of all tasks | Nothing else to do |
| Can it be forgotten? | Yes, but a test finds each query that goes around the method | Yes | Hardly. But the reminders must see everything, and switch it off |
| A reader sees the rule | Yes | Yes | No. It works in secret |
| Later: rights for single tasks | Must be rebuilt | Is there already | Must be rebuilt |
| Work | 3 days | 6 days | 2 days |
| Can we go back? | Yes: one field less | With difficulty | Yes |

## What we suggest

**A.** We accept that rights for single tasks would mean rebuilding. Nobody has asked for them.

## What could go wrong

A query goes around the method. We notice it with a test about the structure, and with tests that play Joe, who is not a member.

## Still open

- Who keeps the tasks of a team that is deleted?
