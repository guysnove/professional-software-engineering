# 3. One copy of TaskFlow

Status: accepted (book 2, chapter 27)

## Situation

One copy manages about 200 lists in a second. We need fewer than 5. Two copies work, but the limit of the API, the menu and the e-mails would no longer be right ([the experiment](../scalability.md)).

## Decision

One copy. If it gets tight, a larger computer first. We remember something in the memory of the program only if it is harmless when it is 30 seconds old.

## What follows

- No Redis, no database server, nothing more to look after.
- If this computer fails, TaskFlow is gone until it is running somewhere else.
- At each delivery, there are about two seconds without TaskFlow.
- What would have to be done for several copies is written down.

## What we did not choose

- **Two copies now, to be safe.** Each of the problems in the table would have to be solved first.
- **Redis now.** It solves a problem that we do not have.

Look at this again when we need more than 60 lists in a second, or when somebody demands that TaskFlow goes on running while a computer fails.
