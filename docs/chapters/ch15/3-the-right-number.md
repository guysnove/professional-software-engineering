---
chapter: 15
lesson: 3
needs:
  - "15.2 resources and methods"
---

# The right number

You ask in a shop for a red umbrella. The seller smiles and says: “Yes, of course!” Then nothing happens. After a while, you find a note on the counter: “Unfortunately, we have none.” Next time, you will not believe the smile any more. Some APIs answer exactly like this.

## A small API

{{code 15/SmallApi/Program.cs 14-31}}

{{output smallapi}}

::: rule Status code
The **status code** tells in one number how it went. **2xx**: it worked. **4xx**: your mistake. Do not send the same again. **5xx**: our mistake. Try again later.
:::

## The ones that you need

| Code | Meaning | When |
|---|---|---|
| 200 | Here it is | An answer with content |
| 201 | Created | Something new, and its address |
| 204 | Done | It worked, and there is nothing to say |
| 400 | Something in your request is wrong | No title |
| 401 | Who are you? | Not signed in |
| 403 | I know you, and you may not | |
| 404 | There is no such thing | Also for the tasks of *others* in TaskFlow |
| 409 | Does not fit the present state | Somebody else has changed it |
| 429 | Too many requests | Wait |
| 500 | We have a problem | |

Ask three questions: Did it work? If not, **whose** mistake was it? Does it help to send the same again?

## Which request may be repeated?

| Method | Changes something? | Twice is like once? |
|---|---|---|
| `GET` | No | Yes |
| `PUT` (replace it by this) | Yes | **Yes** |
| `DELETE` | Yes | **Yes**. It is gone, and it stays gone |
| `POST` (create something) | Yes | **No.** Two requests, two books |

You know the word for the last column: *idempotent* (14.10). Lesson 7 repairs the last line.

{{sim statuscode}}

::: example 404 for foreign tasks
Ben asks for `/api/tasks/17`. The task exists, and it belongs to Ana. TaskFlow answers 404 and not 403. A 403 would tell him: “There is a task 17, but not for you.” Even this is none of his business.
:::

::: why
Why does it matter which error number you choose? Because machines act on it. A program that gets 503 waits and tries again. With 400, it gives up and tells a person. If you answer 200 with “error” in the text, it thinks that all is well, and your own statistics say so too.
:::

::: mistakes
- **200 for everything**, with `"success": false` inside.
- **500 if the user has typed nonsense.** Then somebody is woken at night because of a typing mistake.
- **404 for an empty list.** “You have no tasks” is a good answer: 200 and `[]`.
:::

## Quick check

{{ask ch15-3}}

## Explain it yourself

{{tell ch15-3}}
