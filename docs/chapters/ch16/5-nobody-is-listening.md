---
chapter: 16
lesson: 5
needs:
  - "16.2 exceptions travel"
  - "16.4 started, and not waited for"
---

# Nobody is listening

You ask a colleague: “Could you send the contract today?” and go home. He tries it. The address is wrong. He turns around to tell you, but you have gone. So he shrugs, and goes home too. The next week, you ask why the customer never answered.

## Where does the exception go?

An exception in an asynchronous method waits inside its task. It comes to whoever says `await`. What if nobody does?

{{code 16/Lost/Program.cs 1-19}}

{{output lost}}

The third one is the dangerous one. No message, no crash, no entry in the log. It happened, and nobody knows.

::: rule Each task has an owner
Whoever starts a task waits for it, sooner or later. **Fire and forget** is only for things whose failure does not matter to anybody.
:::

{{sim owner}}

## Four traps

| You write | What happens |
|---|---|
| `SaveAsync();` without `await` | The method goes on before the saving is done. Exceptions are lost |
| `async void Save()` | Nobody can wait for it. An exception can end the whole program |
| `SaveAsync().Result` | The thread stands around (16.3), and the exception arrives wrapped in another one |
| Two queries at once on one `DbContext` | “A second operation was started on this context” |

The compiler finds the first one: warning CS4014. In TaskFlow, warnings stop the build, so nobody can overlook it.

::: example Two went wrong, and you see one
With `WhenAll`, `await` throws only **one** exception, even if ten tasks have failed. The others are in `both.Exception`. If you load ten files and three are missing, you want to tell the user about three.
:::

::: why
Why does .NET not simply report it if a task fails and nobody waits? It did so once. In the first version with tasks, such a program was ended. That was hard on programs in which the failure really did not matter. So since .NET 4.5, it is silent. The responsibility is with you.
:::

::: mistakes
- **`_ = SendEmailAsync();`** in a web request, so that the user does not have to wait. The idea is right, and the way is wrong. Lesson 9 shows a better one.
- **`async void`.** Only for the events of a window, where there is no other way.
- **A `try` around a call without `await`.** It catches nothing, because at this moment, nothing has happened yet.
:::

## Quick check

{{ask ch16-5}}

## Explain it yourself

{{tell ch16-5}}
