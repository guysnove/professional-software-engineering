# How our API behaves

The full list of addresses is at `/openapi/v1.json`. `Api.approved.txt` is the same in short, and a test compares it.

## Requests

| Method | For | If it worked | Send it again? |
|---|---|---|---|
| GET | Reading | 200 | Yes |
| POST | Creating something, or an action such as “done” | 201 with the address, or 204 | For a new task: with the header `Idempotency-Key` |
| PUT | Replacing the fields. Send the `version` that you have read | 200 | Yes |
| DELETE | Deleting | 204 | Yes. The second time, the answer is 404 |

Lists: `?done=false`, `?page=2&pageSize=20` (at most 100). `X-Total-Count` is the total, `Link` leads to the next page.

A key is remembered for a day.

## Errors

Each error is a problem document (`application/problem+json`) with `status`, `title` and often `detail`.

| Status | Meaning | What your program should do |
|---|---|---|
| 400 | Something in the request is wrong. `errors` names the fields | Correct it |
| 401 | Nobody is signed in | Sign in |
| 404 | There is no such thing, or it is not yours | Forget it |
| 409 | Somebody else has changed it | Read it again, and let the user decide |
| 422 | The key was used for another request | Use a new key |
| 429 | Too many requests | Wait as many seconds as `Retry-After` says |
| 5xx | Our fault | Try again later |

## Changing the API

Harmless: a new address, a new optional parameter, a new field in an answer.

Breaks programs: removing or renaming anything, making something required, another type, another meaning, another usual value.
For this we would build a version 2 next to the old one, with a date for the end of the old one.
