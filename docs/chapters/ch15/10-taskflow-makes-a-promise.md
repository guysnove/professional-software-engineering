---
chapter: 15
lesson: 10
needs:
  - "9.9 an approved file"
  - "15.8 adding is harmless"
---

# TaskFlow makes a promise

TaskFlow has had an API since the first book. In this chapter, it has learned four things: errors in one shape, pages, requests that may be repeated, and one rule less that stands in two places. Have we broken anything by this? “I don’t think so” is not an answer that you can give to strangers.

## The promise as a file

ASP.NET Core makes a description of the API from the code, in a format called *OpenAPI*. It is long, and nobody reads it. So a test turns it into short lines:

{{code taskflow-ch15/TaskFlow.Tests/Integration/Api.approved.txt 20-27}}

This is the approved file. You know the idea from Chapter 9: a person has read it, and from now on, each change is noticed.

We made it **before** we changed anything. At the end, the test failed, as expected, and showed this difference:

```text
> GET /api/tasks  takes done (query)
> GET /api/tasks  takes page (query)
> GET /api/tasks  takes pageSize (query)
> GET /api/tasks  answers 400
> POST /api/tasks  answers 422
```

::: rule Read the arrows
Only lines with `>`: something was **added**. Nobody is broken. A line with `<` would mean that something has **disappeared**. Then you need a new version, or another idea.
:::

{{sim readdiff}}

## What we found while reading

When you read your promise for the first time, you discover things:

- `TaskDto has id: integer or string`. Our API also accepts numbers in quotation marks. We had not known that.
- `TaskInput has allowDuplicate`. A field from the form that no program needs (15.4).

## The list of today

| | Before | Now |
|---|---|---|
| Errors | Three kinds of answers | One |
| Lists | All tasks, or nothing | Also in pages, and filtered |
| The same request twice | Two tasks | One, with a key |
| After too many requests | Silence | `Retry-After`: how long to wait |
| “This project does not exist” | Two copies of the rule | One. D-1 is paid |

And `docs/api/guidelines.md` tells other programmers on one page how all addresses behave, and what they can rely on.

132 tests became 148. The oldest of the new ones is perhaps the most important one: *without parameters, all tasks come, as before*. It had passed before we began, and it still does.

::: example A review in seven questions
1. Does the difference contain only `>`?
2. Are the addresses things, with the right method?
3. Is the status honest?
4. Is there nothing in the answer that should not get out?
5. Are all errors in the one shape?
6. Do lists have a limit and a unique order?
7. Can the request be repeated?
:::

::: why
Is a test for the description not a little much? It costs 60 lines, once. In return, nobody can change the promise by accident any more. And in a review, you see it in five lines instead of guessing it from the code.
:::

::: mistakes
- **Approving the file without reading it**, because the test is “annoying”.
- **Describing what you wish for**, and not what the code does.
- **Checking the description only.** That the answers really look like this is checked by the other tests.
:::

## Quick check

{{ask ch15-10}}

## Explain it yourself

{{tell ch15-10}}
