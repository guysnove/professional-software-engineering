---
chapter: 14
lesson: 2
needs:
  - "14.1 each fact once"
---

# Tables that point at each other

In a school, each locker has a number. In the office lies a list: locker 17, Ana. If Ana gets married and changes her name, nobody has to paint the locker. If she leaves the school, somebody must decide: is the locker emptied, or does she have to do that herself first?

## Keys

::: rule Primary key and foreign key
The **primary key** identifies a row. It is unique and does not change. A **foreign key** is a column that contains the primary key of another row. It is an arrow from one table to another.
:::

In TaskFlow, each task has an `Id` and a `ProjectId`. Why a number without a meaning, and not the title, or the e-mail address? Because meaningful things change. Ana gets a new address, and all arrows to her would have to be redrawn. The number 7 has no reason to change.

## Three kinds of arrows

| Relation | How you store it | In TaskFlow |
|---|---|---|
| One to many | The foreign key stands on the side of the many | A user has many tasks: each task has a `UserId` |
| One to many, or none | The foreign key may be empty | A task *may* belong to a project |
| Many to many | A table of its own, with two foreign keys | A task waits for many, and many wait for it: `Dependencies` |

{{fig ch14-tables | Six tables. Arrows lead from Projects, Tasks and Notifications to Users. Tasks also points to Projects. Steps points to Tasks. Dependencies points to Tasks twice. | The tables of TaskFlow. Each arrow is a foreign key.}}

## What if the target disappears?

You delete a row, and others point at it. There are three answers:

| | What happens | In TaskFlow |
|---|---|---|
| **Refuse** | It cannot be deleted while somebody points at it | A project with tasks |
| **Delete too** | The others disappear with it | The steps of a task |
| **Clear the arrow** | The others stay, and point at nothing | |

This is not a question for the database expert. “What shall happen to the tasks if somebody deletes the project?” is a question for the people who use it.

{{sim deleteit}}

::: example Design a small table: comments on a task
1. **The thing:** a comment.
2. **Its facts:** text, time, who wrote it, which task it belongs to.
3. **The key:** a number, `Id`.
4. **The arrows:** `TaskId` and `UserId`, both required.
5. **If the task is deleted:** the comments go too. **If the user is deleted:** refuse, or the discussion would have holes.
6. **The question of the page:** “the comments of this task, newest first”.

The last point helps in lesson 4.
:::

::: why
Could the program not check the arrows by itself? It can, and then an import at night brings tasks for a project that does not exist. If the database knows the arrow, this cannot happen, no matter who writes.
:::

::: mistakes
- **Numbers that mean something:** “customers from Texas begin with 7”. One day, somebody moves.
- **An arrow that the database does not know about:** a column `ProjectNr` without a foreign key. It points into nothing sooner or later.
- **Choosing “delete too” everywhere**, because it is convenient. Then one click deletes half a year of work.
:::

## Quick check

{{ask ch14-2}}

## Explain it yourself

{{tell ch14-2}}
