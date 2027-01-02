---
chapter: 13
lesson: 6
needs:
  - "13.5 a check finds captives"
  - "7.11 global variables"
---

# Hello, Ben!

There is a second way to mix up two visitors. This time all lifetimes are legal, and no check complains. Ana signs in, and the page greets her: “Hello, Ben!” She reloads the page, and everything is fine. It happened once in a thousand times, and only on busy days.

## A note on the door

{{code 13/Hello/Program.cs 1-12}}

{{output hello}}

Follow the clock:

| Time | What happens | On the note |
|---|---|---|
| 0 ms | Ana’s request writes “Ana” and asks the database | Ana |
| 0 ms | Ben’s request writes “Ben” and asks the database | **Ben** |
| 50 ms | Ben’s page reads the note: Ben | Ben |
| 200 ms | Ana’s page reads the note: **Ben** | Ben |

::: rule No memory about anybody
A singleton must **never remember anything about one user or one request**. It is the note on the door that each visitor overwrites.
:::

{{sim hellorace}}

## The repair

Do not write a note. Hand the name on:

```csharp
async Task<string> Page(string signedIn, int workMs)
{
    await Task.Delay(workMs);
    return $"Hello, {signedIn}!";
}
```

A parameter belongs to this one call. Nobody else can overwrite it. Or ask for it anew, as TaskFlow does: `CurrentUser` is scoped and reads the name from the request each time.

## What finds which mistake?

| Mistake | Who finds it |
|---|---|
| A captive | The check of the container, at the start |
| A missing recipe | `ValidateOnBuild`, at the start |
| Memory about a user in a singleton | **Only you**, in a review, or a test with two requests at once |
| A singleton with an ordinary `Dictionary` into which all write | **Only you**. Use `ConcurrentDictionary` (Chapter 16) |

::: example What a singleton may remember
Things that are the same for everybody: exchange rates, the list of holidays, settings. But if several requests write at the same time, the store must be made for it.
:::

::: why
Is this not the same as the global variable from Chapter 7? Exactly. A singleton with a memory *is* a global variable. It only has better clothes. The container does not protect you from this, because technically, nothing is wrong.
:::

::: mistakes
- **“It works on my computer.”** There is only one visitor on your computer.
- **Waiting longer, or trying again.** This makes the mistake rarer, and so harder to find.
:::

## Quick check

{{ask ch13-6}}

## Explain it yourself

{{tell ch13-6}}
