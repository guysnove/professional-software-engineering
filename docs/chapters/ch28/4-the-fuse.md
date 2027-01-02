---
chapter: 28
lesson: 4
needs:
  - "28.3 when not to repeat"
  - "27.11 a helper needs a brake"
---

# The fuse

There is a short circuit in the toaster. Without a fuse, the cable in the wall would get hot, and the house would burn down. The fuse jumps out. Now the toaster does not work, and neither does the lamp next to it. Annoying, but the house is still standing.

## Waiting is contagious

The mail server does not answer. Each request waits five seconds for it. 100 people click. Now 100 requests are waiting, and hold on to memory and connections. The 101st only wants to see its list, and does not get through any more. **One** small, unimportant part has brought everything to a standstill.

::: rule Circuit breaker
If a partner has failed several times in a row, **do not ask him any more** for a while. Say “not now” at once. After a pause, try **once**. If it works, everybody may ask again.
:::

{{code 28/Breaker/Program.cs 11-18}}

{{output breaker}}

From second 3 on, nobody waits any more. The people get a quick answer, even if it is not the one that they hoped for. And the partner, who is perhaps just getting back on his feet, is left in peace.

{{sim fuse28}}

## Three relatives

- **Compartments** (*bulkhead*), as in a ship. At most 10 requests may wait for the mail server at the same time. If there is a hole in this compartment, the others stay dry.
- **A second choice** (*fallback*). No recommendations today? Then show the bestsellers. The exchange rate does not come? Show the one from this morning, with the time next to it.
- **Less, but running.** The search is down. The shop goes on selling, without a search.

::: example What does TaskFlow do without the mail server?
It notices it only in the background. The click on “Done” works, the message in TaskFlow appears, and the e-mail comes later. Here, we need no fuse, because nobody is waiting. This is the best of all possibilities: **do not depend on it** in the moment of the click. Go through your program once and ask at each foreign service: “What can people still do if this one is gone?”
:::

::: why
Is “not now” not worse than a slow answer? For the single person, hardly: after five seconds of waiting, there would have been an error, too. For all others, it is much better. And there is one more advantage that you cannot see from outside: the partner gets a chance. If a thousand requests are waiting in front of the door when he comes back, he falls over again at once. This is how short failures become long ones.
:::

::: mistakes
- **A fuse without somebody who hears about it.** When it jumps out, this belongs into the log, and perhaps to an alarm.
- **Blowing after a single mistake.** Somebody always stumbles.
- **A second choice that nobody has ever tried out.**
:::

## Quick check

{{ask ch28-4}}

## Explain it yourself

{{tell ch28-4}}
