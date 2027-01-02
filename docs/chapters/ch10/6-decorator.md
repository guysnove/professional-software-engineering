---
chapter: 10
lesson: 6
needs:
  - "8.8 wrap, do not inherit"
  - "10.5 an adapter changes the interface"
---

# Decorator: the same, and a little more

A gift is wrapped in paper. Around it, you put a second layer against the rain. Around this, a box. Whoever carries it still carries “a gift”. Each layer adds something, and none of them had to open the gift. You may choose the layers, and also their order.

## The shape

::: rule Decorator
**Decorator:** wrap an object in another one with the **same interface**, which adds something and then calls the inner one. Neither the caller nor the inner object changes.
:::

Here is a slow service for exchange rates, and a wrapper that remembers the answers:

{{code 10/Decorator/Program.cs 14-34}}

`CachedRates` *is* an `IRates`, and it *has* an `IRates`. That is the whole trick.

| | Adapter | Decorator |
|---|---|---|
| Interface | Changes it | Keeps it |
| Purpose | Make it fit | Add something |
| Can you put several around each other? | Hardly useful | Yes |

## The order matters

A second decorator measures the time. Should it stand outside the cache, or inside?

{{output decorator}}

The result is the same. But outside, the timer saw all 1,000 calls, and 999 of them took no time. The average looks wonderful. Inside, it saw only the one real call. If your question is “how slow is the service?”, then the timer belongs *inside*. If it is “how long do our users wait?”, it belongs *outside*.

{{sim layers}}

## You use it already

- `GZipStream` wraps a stream and makes the data smaller. The caller still writes into a stream.
- The *middleware* in `Program.cs` of TaskFlow: each piece wraps all the ones after it. This is why the order of the lines matters there.

::: example Log each payment
Three classes take payments. Each call shall be logged. Write the log line into all three? Then you forget it in the fourth.

One `LoggingPayments` around whichever one is used does it. And in the tests, you leave it out.
:::

::: why
Why not inherit: `class CachedRates : SlowRates`? Then the cache works for one class only. Tomorrow there is a second service, and you need `CachedOtherRates`. With a timer, the number of classes doubles again. Wrappers can be combined freely.
:::

::: mistakes
- **A cache that never forgets.** Exchange rates change. Chapter 27 deals with this.
- **A decorator that changes the meaning**, for example one that rounds the rates. The caller expects the same promise (8.4).
- **Six layers, and nobody knows what happens.** Each layer should be worth its name.
:::

## Quick check

{{ask ch10-6}}

## Explain it yourself

{{tell ch10-6}}
