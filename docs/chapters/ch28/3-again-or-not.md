---
chapter: 28
lesson: 3
needs:
  - "28.2 repeating with a key"
  - "15.3 the right number"
  - "16.7 pauses that grow"
---

# Again, or better not?

A door does not open. You pull again. And again. If it only jams a little, this helps. If it says “Push” on it, you can go on pulling until tomorrow.

## Will it be different next time?

::: rule Repeat only what can change
Try again if the next time **could** turn out differently. And stop if the answer will be the same.
:::

| Answer | Again? | Why |
|---|---|---|
| Silence, connection refused | Yes | Perhaps the other side is restarting right now |
| `503`, `500` | Yes | Its fault, and perhaps only for a moment |
| `429` too many | Yes, **but later** | It has even told you when (`Retry-After`) |
| `400`, `422` | No | Your request is wrong. It will also be wrong in a minute |
| `401`, `403`, `404` | No | You may not do it, or it does not exist |

And the second question is always: **may** it be repeated? Without a key, and with something that does harm twice, neither. Then ask a person, or look first whether it has happened.

{{sim again28}}

## With pauses

You know the rest from Chapter 16: a pause that doubles, a little chance, and an end. 30 seconds, 1 minute, 2 minutes, 4 …

## Three times three times three

A page asks service A, and tries three times. Service A turns to service B, and tries three times. Service B turns to the database, and tries three times. The database is overloaded. How many requests does it get for a **single** click?

3 × 3 × 3 = **27**. At exactly the moment at which it needs peace and quiet.

So repeat in **one** place. Usually, this is the outermost one that knows what it is about, or the innermost one that is nearest to the trouble. But not in all of them.

::: example Do not build it yourself
In .NET, there is a package named `Microsoft.Extensions.Http.Resilience`. One line, `AddStandardResilienceHandler()`, and each call gets a time limit, a few tries with growing pauses and chance, and the fuse from the next lesson. We have built it by hand here in order to understand it. In your project, take the package, and read which numbers it uses. “The library does that” is a good answer. “I do not know what the library does” is not.
:::

::: why
Is a user who clicks “Pay” three times not the same thing? He is! The impatient person is the oldest retry without a pause in the world. So a page that takes money needs the key as well: it is created when the page is **shown**, and is sent along with each click. And the button goes gray after the first one. But the gray button alone is not enough. He can reload the page.
:::

::: mistakes
- **Repeating everything that is not `200`.**
- **Without an end:** “until it works”.
- **Not writing it down.** A system that quietly needs three tries for each request all day long looks perfectly healthy.
:::

## Quick check

{{ask ch28-3}}

## Explain it yourself

{{tell ch28-3}}
