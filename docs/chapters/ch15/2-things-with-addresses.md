---
chapter: 15
lesson: 2
needs:
  - "15.1 a promise"
  - "C# 16 requests and answers"
---

# Things with addresses

In a good hotel, the rooms have numbers. Room 214 is on the second floor, and you find it without asking. In a strange hotel, the rooms are called “the one where the plumber was last week”. People who have worked there for years find it too. All others stand in the corridor.

## Names for things, not for actions

::: rule Resource
A **resource** is a thing with an address of its own: `/books/3`. The address says **what**, and the method says **what to do** with it.
:::

| Not like this | But like this |
|---|---|
| `GET /getBook?id=3` | `GET /books/3` |
| `POST /deleteBook?id=3` | `DELETE /books/3` |
| `GET /createBook?title=Emma` | `POST /books` |

On the left, a stranger must learn a new word for each action. On the right, he knows one address and guesses the rest: if `GET /books/3` exists, then there is probably `DELETE /books/3`, and `/members/7` as well.

This style is called **REST**. It comes from the dissertation of Roy Fielding from the year 2000. In short: use the web as it was meant to be used.

## Some good habits

- Plural: `/books`, and then `/books/3`
- What belongs to something stands below it: `/tasks/3/steps/7`
- Small letters. Words are joined with a hyphen: `/due-dates`
- Numbers that do not change and carry no meaning (14.2)

{{sim addresses}}

## And if it is an action?

“Mark as done” is no thing. There are two ways:

1. **A small address for the action:** `POST /tasks/3/done`. TaskFlow does this. It is clear, and everybody understands it.
2. **Turn the action into a thing.** Somebody borrows a book. In place of `/books/3/borrow`, you create a *loan*: `POST /loans`. A loan has a number, a date and a history. Now you can ask for it: `GET /loans/12`.

::: example When does the second way pay off?
If somebody will ask later: “Who had this book in March?” Then the loan is a thing of its own. Nobody will ever ask for the click that marked a task as done, so the first way is enough.
:::

::: why
Is this not only a question of taste? Partly. `/getBook` works too. But the web has many helpers between the two sides: stores that remember answers, programs that repeat requests, tools that count errors. They know `GET` and `DELETE`, and can help you. They do not know your word `getBook`.
:::

::: mistakes
- **Deleting with `GET`.** A search engine or a browser that loads pages in advance follows all links, and empties your library.
- **Addresses that show the tables:** `/tbl_task_2`. They would change with each change of the database.
- **Very deep addresses:** `/users/7/projects/3/tasks/12/steps/4`. `/tasks/12/steps/4` says the same.
:::

## Quick check

{{ask ch15-2}}

## Explain it yourself

{{tell ch15-2}}
