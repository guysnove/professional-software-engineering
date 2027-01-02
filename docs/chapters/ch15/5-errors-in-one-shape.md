---
chapter: 15
lesson: 5
needs:
  - "15.3 status codes"
---

# Errors in one shape

You call an office because a form came back. “There was an error.” Which one? “We cannot tell you.” The next office says: “Field 7: the date is in the past. Please send it again.” Both have refused you. But with the second one, you know what to do.

## A standard for bad news

Errors are a part of the contract. Programs read them more often than you would think. There is a standard for how they look, called *problem details* (RFC 9457):

```json
{
  "title": "One or more validation errors occurred.",
  "status": 400,
  "errors": {
    "Title": [ "A title needs 3 to 80 characters." ],
    "Priority": [ "Please choose High, Medium or Low." ]
  },
  "traceId": "00-4bf9…"
}
```

::: rule One shape for all errors
Give each error the same shape: the **status**, a short **title**, and a sentence that helps. And tell **all** mistakes at once, not only the first one.
:::

The `traceId` is a number for this one request. If somebody asks for help, he sends you this number, and you find the request in your log.

## We tested TaskFlow

Six ways to fail. What does each of them answer?

| What went wrong | Status | What came |
|---|---|---|
| Not signed in | 401 | nothing |
| Too many requests | 429 | nothing |
| No such task | 404 | JSON |
| An invalid task | 400 | JSON |
| `/api/tasks/seven` | 404 | **a web page** |
| `/api/horses` | 404 | **a web page** |

A program would have to understand three kinds of answers. And it got a friendly page for people, with a menu and a picture.

{{sim oneshape}}

The repair in `Program.cs` distinguishes who is asking:

{{code taskflow-ch15/TaskFlow/Program.cs 43-45}}

Now all six have the same shape, and a test with six cases keeps it that way.

::: example What a program can do now
| Status | Reaction |
|---|---|
| 400 | Show each message next to its field |
| 401 | Ask the user to sign in again |
| 409 | Read the task again, and let the user decide |
| 429 | Wait as many seconds as `Retry-After` says |
| 5xx | Try again later |

A few lines of code, for all the addresses of TaskFlow.
:::

::: why
How had this grown? In the first book, somebody was annoyed by a web page in the API. He turned off the pages for errors there. So the web page was gone, and with it each answer. It was a quick repair for one symptom, and it caused the next one. When you find such a line, ask what it was for before you build on it.
:::

::: mistakes
- **Showing the inside:** “SqliteException in line 214 of EfTaskRepository.cs”. This does not help the other one, and it helps an attacker.
- **“Invalid input.”** Which one? What would be valid?
- **Only the first mistake.** Then he has to send it three times for three mistakes.
:::

## Quick check

{{ask ch15-5}}

## Explain it yourself

{{tell ch15-5}}
