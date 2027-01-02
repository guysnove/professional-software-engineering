---
chapter: 12
lesson: 5
needs:
  - "12.4 a rule about one thing, or about several"
  - "11.4 keep the rules inside"
---

# Where the rules live

“No shoes in the bedroom” is a rule of the house. “No running near the pool” is a rule of the swimming pool. Nobody hangs the second rule on the wall of the bedroom. In programs, this happens all the time: a rule stands where somebody was just working when he needed it.

## Things with or without rules

::: rule Domain model
The **domain model** is the classes for the things of your business, in the words of your business, together with their rules.
:::

There are two styles:

| | Only data | Data and rules |
|---|---|---|
| Properties | Everybody can set them | `private set` |
| The rules stand | In services | On the thing itself: `loan.Return(today)` |
| Good | Simple, and easy with a database | A wrong state cannot arise |
| Danger | A rule is forgotten or written twice | More work in the beginning |

`Loan` has the second style. TaskFlow’s `TaskItem` is in between: it has public properties, because Entity Framework fills them. But `IsOverdue` and `IsDueSoon` stand on it. The decision is written down, with a note when to look at it again.

## Checks in four places

“Where do I check the input?” In several places, because there are different questions:

| Place | The question | Example |
|---|---|---|
| Web | Does it have the right **form**? | Is the title there? Is this a date? |
| Application | Is it **allowed now**? | Does this project belong to you? |
| Domain | Is the thing **possible at all**? | No loan without a book |
| Database | The **last guard** | No second account with this address |

{{sim whererule}}

The last one catches what no check before can see: two requests in the same moment (10.9).

::: example One thing, several shapes
A task has different shapes in TaskFlow:

- `TaskItem`: the thing itself, in the domain
- `TaskInput`: what the form sends
- `TaskDto`: what the API gives to other programs

Why not only one? Because they change for different reasons. If we add a field for ourselves, other programs should not suddenly see it. Separate the shapes at the border to *others*. Inside, one shape is enough.
:::

::: why
Is this not the same check four times? No. “The date is missing” and “the date is in the past” are different questions, and a form cannot know whether somebody else took the same address a millisecond ago. It is bad only if the *same* rule is written in two places. Then you need one place, as in lesson 8.9.
:::

::: mistakes
- **`[Required]` on a domain class, and nothing else.** This is a hint for forms. An object can still be created without the value.
- **Rules in the database only.** The user gets “UNIQUE constraint failed” in place of a friendly sentence.
- **The word “Manager” in a class name.** Mostly, a rule is missing its real place.
:::

## Quick check

{{ask ch12-5}}

## Explain it yourself

{{tell ch12-5}}
