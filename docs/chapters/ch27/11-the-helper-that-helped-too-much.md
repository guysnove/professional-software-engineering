---
chapter: 27
lesson: 11
needs:
  - "27.6 a stampede"
  - "24.10 one change for all"
---

# Case study: the helper that helped too much

On September 23, 2010, Facebook was down for two and a half hours, for a large part of the world. It was the worst failure in more than four years. In the evening, Robert Johnson, who was responsible for the software, wrote openly what had happened. It was not an attack, and no hardware had failed. A safety mechanism had done exactly what it was built for.

## The helper

Some settings of Facebook were in a database, and as notes in a cache, because each server needs them all the time. Now and then, such a note gets damaged. So somebody had built a helper:

> If a value in the cache looks **invalid**, delete the note, and fetch a fresh one from the database.

Sensible, is it not? It had worked for a long time. Read it once more, and look for the hidden assumption.

## The day

On this day, somebody changed a setting **in the database**. And the new value looked invalid to the helper.

1. Each server sees: invalid! It deletes the note, and asks the database.
2. The database answers, with the same invalid value.
3. Each server sees: invalid! …

Hundreds of thousands of questions a second. The databases could not manage this any more, and began to answer with errors. And now comes the worst part: the helper also took an **error** for an invalid value. So it deleted the note then, too. Even when the setting had long been corrected, it did not stop. The databases were so busy with the questions that they could not answer any of them, and so new questions came.

{{sim loop27}}

::: rule A helper needs a brake
Whatever repairs something **by itself** needs a limit: how often, how quickly, and when does it give up and call a person?
:::

## The end

There was only one way out: cut off **all** traffic to these databases. So switch off Facebook. Then let the people back in slowly. The helper was switched off for the time being.

## What it teaches

- **An error is not an answer.** “I could not find out” is something other than “the value is wrong”. Keep the old note if you do not get a new one.
- **One asks, the others wait** (27.6). Then it would have been one question for each server, and not thousands.
- **Wait longer each time** (16.12).
- **Check a setting before it goes to everybody.** Like code: one server first (24.7).
- **Is there a switch?** If you build something that acts by itself, also build the lever with which a person can stop it, quickly.

::: example Look at your own helpers
“If the connection is gone, restart the service.” “If the folder is full, delete the oldest files.” “If a test is red, run it again.” For each one, ask: what if the cause does **not** go away through this? Then it will do it again. And again. How many times? If the answer is “without end”, build in a brake today.
:::

::: why
The hidden assumption was: “If the note is broken, the **original** is fine.” This was true for years. Such assumptions are hard to find, because they are not written anywhere. A good question helps: “What does this code believe about the world?” Write down the sentences. Then ask of each one: “And if not?”
:::

::: mistakes
- **Treating errors like normal values.**
- **Automatic repair without a counter.** At the very least, somebody should see how often it has repaired something today.
- **Coming back with everybody at once.** Let them in slowly.
:::

## Quick check

{{ask ch27-11}}

## Explain it yourself

{{tell ch27-11}}

## Source

- Robert Johnson, [More Details on Today’s Outage](https://engineering.fb.com/2010/09/23/uncategorized/more-details-on-today-s-outage/), Facebook Engineering, September 23, 2010.
