---
chapter: 6
lesson: 4
needs:
  - "1.5 non-functional requirements"
  - "5.10 a page must not get slower with more tasks"
---

# How well it does it

Two coffee shops sell the same coffee. In one of them you wait two minutes, in the other twenty. On paper, both do the same: they serve coffee. The difference is not *what* they do but *how well*. This kind of requirement is the one that teams forget most easily, until the first angry call.

## Put a number on it

::: rule Non-functional requirement
A **non-functional requirement** says how well the program must do its work: how fast, how safe, how reliable, how easy to use. It needs a measure, so that you can check it.
:::

| A wish | A requirement |
|---|---|
| The page must be fast. | The task list of a user with 1,000 tasks is there within 300 milliseconds, on the real server. |
| The program must be safe. | A user who is not in the team gets the answer 404 for each address of the team. |
| It must be available all the time. | It can be reached 99.5 percent of each month, measured from outside. |
| It must be easy to use. | Four of five new users can assign a task within ten minutes, without help. |

Even “easy” can be measured: watch five people.

{{sim uptime}}

## Everything has a price

Ask Maya: “How quickly should a notification arrive?” She says: “At once, of course.” Now ask: “Within a minute is easy to build. Within a second needs three more weeks. What is it worth to you?” She says: “A minute is fine.”

::: idea Ask what it is worth
Without a price, the answer to “how fast, how safe, how often?” is “as much as possible”. With a price, you get a real answer.
:::

These wishes also pull against each other. If TaskFlow signs you out after ten minutes, the data is safer, and Sam is annoyed ten times a day. You cannot decide this alone. The stakeholders must.

## Limits that you did not choose

A **constraint** is not a wish. It is a fact that your solution has to respect:

- **Technology:** it must run with .NET 10 and SQLite, as today.
- **Money:** no paid service for messages.
- **Time:** the first part in four weeks.
- **Law:** in the European Union, people can ask in many cases for their personal data to be deleted. If that applies to you, your program must be able to do it. Ask a lawyer about the details.

Find constraints early. They rule out whole groups of solutions.

::: example Say under which conditions
“A notification arrives within one minute.” With how many users? If 50 people use TaskFlow, this is easy. With 50,000, it is another program.

Better: “**With up to 50 active users**, 95 of 100 notifications are visible within one minute.” Now everybody knows what was promised, and what was not.
:::

::: why
Why “95 of 100” and not all of them? Because sometimes a server restarts, or a network is slow. “All” would be a promise that nobody can keep, and one late message would mean that the requirement has failed. With 95, a single hiccup is allowed, but a slow program is not.
:::

::: mistakes
- **“Fast, safe and reliable” in the first paragraph and no number anywhere.**
- **Copying numbers from another project.** 99.99 percent is very expensive. Do you need it?
- **Finding out about the law after the release.**
:::

## Quick check

{{ask ch6-4}}

## Explain it yourself

{{tell ch6-4}}
