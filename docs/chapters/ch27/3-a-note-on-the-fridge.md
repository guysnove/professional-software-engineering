---
chapter: 27
lesson: 3
needs:
  - "3.7 a dictionary finds something at once"
  - "26.8 remember the result"
---

# A note on the fridge

“When does the pool open?” You look it up on the Internet: at 9. The next day, somebody else asks. Look it up again? You write “Pool: 9” on a piece of paper and stick it on the fridge. From now on, it takes one second. Until the pool begins to open at 10 in winter.

## Remember the answer

::: rule Cache
A **cache** keeps a copy of an answer in a place that is quicker than the original. It is good if something is **asked often** and **changes rarely**.
:::

The words for it:

| Word | At the fridge |
|---|---|
| *Hit* | The note is there |
| *Miss* | No note. You have to look it up, and then write one |
| *Hit rate* | In how many of 100 cases was there a note? |
| *Time to live* (TTL) | “After a week, I throw the note away” |
| *Stale* | The note says 9, and the pool opens at 10 |

## Look, ask, write down

{{code 27/Notes/Program.cs 14-21}}

Three steps. Is there a note that is still valid? Then take it. If not, ask the original, write it down, and give it back. Almost each cache in the world works like this.

{{output notes27}}

Read the third line. The truth is 12, and the cache says 10. It does not report an error. It is simply **wrong**, and quite sure of itself.

{{sim fridge}}

## Is it worth it?

Two questions:

1. **How often is the same thing asked** before it changes? If Ana’s tasks are shown once and changed once, the note is never read. Then it is only additional work.
2. **How bad is it if it is old?** The opening hours of the pool: a nuisance. Your account balance: a catastrophe.

::: example You have been using them all along
Your browser keeps pictures, so that the second page appears more quickly. The processor keeps what it has just read from the memory. The database keeps rows that are often read. And Docker keeps layers (25.4). All of them do the same. And with all of them, somebody has had to answer the same question: when is the note no longer valid?
:::

::: why
Why not simply remember everything? Because memory is limited, and because each note can be wrong. Ten notes on the fridge are helpful. With two hundred, nobody finds the right one, and half of them are out of date. So each cache needs a **limit**: how many, and for how long. Without a limit, it grows until the program runs out of memory, usually at night.
:::

::: mistakes
- **A cache as the first idea.** First do less work (26.8). A cache hides a slow query. It does not repair it.
- **No limit.** A `Dictionary` that only grows is a leak with a friendly name.
- **Remembering errors:** the database was gone for a moment, and now the cache says “not available” for an hour.
:::

## Quick check

{{ask ch27-3}}

## Explain it yourself

{{tell ch27-3}}
