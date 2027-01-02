# How we plan

Two weeks are one step. Each step has a goal in one sentence, and ends with something that somebody can use.

| When | What | At most |
|---|---|---|
| First Monday | Choose the goal and the stories for it | 2 hours |
| Each day | What is stuck? We begin with the cards that are almost done | 10 minutes |
| Last Thursday | Show the running program to somebody who uses it | 1 hour |
| Last Friday | Look back: one or two things that we will do differently | 1 hour |

One person decides **what** comes first, after talking to the others. Those who build it decide **how**, and how much fits in.

## The board

Backlog → Ready → In progress (**at most 3**) → In review (**at most 2**) → Done

If a column is full, nobody begins anything new. Help to finish something.

## A story may begin if …

- it says who wants what, and why, and names its requirement
- there are examples, and at least one for what must **not** happen
- it has at most 8 points
- what it needs is there
- we have asked: what could somebody do with it who means harm? (see [the threat model](../security/threat-model.md))

## A story is done if …

- each example is a test, and all tests are green
- somebody else has read it ([how](../../CONTRIBUTING.md)), and it is on `main`
- the requirements and the other documents fit again
- somebody who did not build it has used it

“Done, only the tests are missing” is not done. It counts as 0 points.

## How large is it?

We compare with what we have built already:

| Points | As large as |
|---|---|
| 1 | The list of the overdue tasks (chapter 21) |
| 3 | The warning about a title that exists already (chapter 3) |
| 8 | Tasks that wait for other tasks, without circles (chapter 4) |
| 13 | The notifications (chapter 10). Too large for one story: divide it |

Points are for our own planning. They are no measure of how hard somebody works.
