---
chapter: 27
lesson: 6
needs:
  - "27.3 a miss"
  - "16.12 everybody tried again"
---

# When everybody asks at once

The teacher has written the homework on the board. Thirty children copy it in peace. Then somebody wipes the board by mistake. In the same second, thirty hands go up, and thirty voices ask the same question.

## The moment after the note

A note is valid for 60 seconds. 100 people a second read it. Wonderful: the database is asked once a minute. Then the note runs out. The next visitor finds nothing, and asks. This takes half a second. During this time, **50 more** come, find nothing either, and also ask.

This is called a *cache stampede*. The database, which was asleep a moment ago, suddenly gets everything at once. It gets slower. So even more people come before the first answer is there.

{{code 27/Crowd/Program.cs 3-10}}

{{output crowd}}

The second way:

{{code 27/Crowd/Program.cs 19-24}}

It remembers not only the finished answer, but also that somebody is **already on the way**. .NET has this ready-made: `HybridCache` makes sure by itself that only one asks.

::: rule One asks, the others wait
If a note is missing, **one** person may fetch it. All others wait for the same answer.
:::

{{sim stampede}}

## Two more helpers

- **Not all at the same minute.** If 10,000 notes are written at the start, all of them run out at the same time. So add a little chance: “30 seconds, plus or minus 5”. You know this from the pauses in Chapter 16.
- **Better an old one than none.** If the original does not answer, show the old note, with “As of 10:42”. For many things, this is much better than an error page.

::: example What is left without notes?
Somebody restarts the cache server at noon. All notes are gone. Can the database bear this? If 95 of 100 questions were answered by notes before, it now gets **twenty times** as many as usual. Many systems do not survive this. So ask it on a quiet day: “What happens if the cache is empty **right now**?” If the answer is “then everything falls over”, your cache is no longer an improvement. It is a support pillar, and nobody planned it as one.
:::

::: why
Is this not very similar to the retry storm in Chapter 16? It is the same pattern. Many do the same thing at the same moment, because the same thing happened to all of them. Each one behaves sensibly for itself. Only together are they a disaster. If you once recognize this shape, you will see it in many places: in traffic jams, in bank runs, and with the toilets in the theater at the break.
:::

::: mistakes
- **Testing with one user.** Then there is no stampede.
- **All notes with the same time.**
- **If the database gives an error: delete the note and ask again at once.** What becomes of this is shown in lesson 11.
:::

## Quick check

{{ask ch27-6}}

## Explain it yourself

{{tell ch27-6}}
