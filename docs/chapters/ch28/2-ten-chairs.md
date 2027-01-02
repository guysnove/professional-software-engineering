---
chapter: 28
lesson: 2
needs:
  - "28.1 silence"
  - "15.7 a key for repeating"
---

# Ten chairs

You order ten chairs, one call for each. The line is bad. Sometimes the shop does not hear you at all. Sometimes it hears you and reserves the chair, but you do not hear the answer. At the end, you have six confirmations. How many chairs are reserved?

## Three ways to order

A small program plays it through. Each fourth call gets lost on the way **there**. Of the others, each fifth answer gets lost on the way **back**:

{{code 28/Chairs/Program.cs 11-25}}

{{output chairs}}

Look at the lines one by one.

**Once.** Six confirmed, but **eight** reserved. For two chairs, you believe that it did not work, and the shop knows better. This is the silence from the last lesson.

**Again if no answer.** Wonderful, all ten are confirmed! And **thirteen** chairs are reserved. For the lost calls, it was right to ask again. For the lost *answers*, you have ordered twice. And from your side, the two look the same.

**Again, with a key.** Each order has a number, such as `order-7`. Whoever repeats it says the same number. The shop knows it, does nothing, and says “done”. Ten confirmed, ten reserved.

::: rule The three belong together
**A time limit**, so that you do not wait forever. **Repeating**, so that something lost does not stay lost. And a **key**, so that repeating does no harm.
:::

If one of the three is missing, you get one of the first two rows.

{{sim chairs28}}

## The key names the order, and not the call

Who makes up the key? The **customer**, once for each order, **before** the first try. If he makes a new one for each try, the shop sees thirteen different orders, and everything was for nothing. You know this from the API of TaskFlow (15.7).

::: example What is harmless anyway?
Some things you may repeat without a key, because twice is the same as once:

- Reading something
- “Set the title to *Pay rent*”
- “Delete task 7”

And others not: “Add one”, “Take off 20 dollars”, “Send an e-mail”. Here is a little trick: often, you can turn the second kind into the first one. Not “Add 1”, but “The number is now 8”. Not “Add a comment”, but “Comment 4711 has this text”.
:::

::: why
How long should you wait for an answer? Look at your measurements: if 99 of 100 answers come within half a second, two seconds are generous. .NET waits **100 seconds** by itself if you say nothing. No person waits that long in front of a page. And a limit does not say: “It did not work.” It only says: “I am not waiting any more.” Write this difference into your error messages, too: “We do not know yet whether it has worked” is more honest, and more useful.
:::

::: mistakes
- **A new key for each try.**
- **No time limit.** One slow partner, and all your requests are waiting for him.
- **“It failed”** as a message, if you only know that there was no answer.
:::

## Quick check

{{ask ch28-2}}

## Explain it yourself

{{tell ch28-2}}
