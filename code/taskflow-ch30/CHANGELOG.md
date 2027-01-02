# What is new in TaskFlow

For the people who use it. What changed in the code is in Git.

## 1.1.0, January 2027

You do not have to change anything. Settings, links and programs that use our API go on working.

**New**

- Show only the tasks that are overdue.
- Get told when a task of yours can start, because the one it was waiting for is done.
- A warning if you are about to add a task that exists already.

- Long lists come in pages of 50, and are much faster.

- E-mails are no longer lost if the mail server has a break.

- The administrator sees e-mails that could not be sent, with the reason, and can try them again.

**Safer**

- Whoever wants to become the administrator can no longer do so by being quick.

**For programs that use our API**

- Each address now says what it does, at `/openapi/v1.json`.
- Nothing that worked before has changed.

**For those who run TaskFlow**

- The database gets new tables and columns at the first start. The older version also runs with it, so you can go back.
- New: `/health/details`, an alarm script, a backup script. Instructions: `docs/operations.md`.
- New: a container, `docker compose up`.
