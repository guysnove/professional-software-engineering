# 2. The list of services is checked at each start

Status: accepted (book 2, chapter 13)

## Situation

ASP.NET Core checks the list of services only in development. We registered `Notifier` with a wrong lifetime on purpose.
All tests complained, but in production, TaskFlow started as if nothing had happened.

## Decision

`ValidateScopes` and `ValidateOnBuild` are on everywhere. A test checks the list too.

## What follows

- With a wrong lifetime, TaskFlow does not start. This is loud, and it happens at once.
- The start takes a little longer.

## What we did not choose

- **Leave it as it is, because the tests find it.** Production can have other settings than the tests.
