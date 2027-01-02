---
chapter: 19
lesson: 10
needs:
  - "19.7 gates"
  - "18.11 a test of the whole"
---

# Case study: forty seconds

On June 4, 1996, the first Ariane 5 took off from Kourou, in South America. It was the new, large rocket of Europe, after ten years of work. About forty seconds later, it suddenly turned to the side, broke apart, and blew itself up, as it should in such a case. The rocket was fine. The program did exactly what it had been told.

## A number that did not fit

The program in the steering system had been taken over from Ariane 4, where it had worked reliably for years. One place turned a large number with many digits into a small one with 16 bits. Such a small number ends at 32,767.

{{code 19/Rocket/Program.cs 1-9}}

{{output rocket}}

Ariane 4 was slower at the start. The value had always fitted. Ariane 5 flew on another path, and much faster sideways. The value did not fit any more. The computer reported an error and switched itself off. The spare computer had done the same a moment before, because it ran the same program.

(The numbers 20,000 and 50,000 are our example, and not the real ones.)

## The bitter part

The calculation that failed was **not needed** any more at this moment. It served to align the system *before* the launch. For Ariane 4, there had been a reason to let it run on for a while. For Ariane 5, there was none. Nobody had taken it out.

## They had thought about it

The inquiry board led by Jacques-Louis Lions found out: the developers had examined which numbers could become too large. They had protected some of them. For others, they had decided that there was enough room, and this was right, for Ariane 4. This reason was not written down in the program.

And there had been a discussion about testing the steering system with the real flight path of Ariane 5. It was not done. The reasons sounded sensible: it had worked on Ariane 4, and it was difficult to simulate.

::: rule “It has always worked”
Tested code is tested for the **conditions** in which it was tested. If you use it somewhere else, test it there.
:::

{{sim launch}}

## What could have stopped it?

| Net | |
|---|---|
| A list of examples with the **new** flight path | Would have shown the number that does not fit |
| A test of the whole, as in Chapter 18 | With the real path, the board says, the failure could have been found |
| The reason as a comment: “fits, because Ariane 4 is at most this fast” | Somebody would have stumbled over it (7.8) |
| Taking out what nobody needs | The code would not have been there at all |
| A spare that is **different** | Two equal computers make the same mistake at the same time |

::: example In TaskFlow
We take code over, too: packages, classes from an older project, an example from the Internet. Ask three questions: which conditions was it made for? Do they still hold here? And which test of *ours* shows it?
:::

::: why
Is it not good to take over what has proved itself? Yes, mostly. It was not wrong to use the program from Ariane 4. Something else was missing: the question of what is *different* this time. The more reliable something has been, the less anybody asks. This is why an automatic check is so valuable. It is not impressed by past successes.
:::

::: mistakes
- **Leaving dead code in**, “it does no harm”. You know this from Chapter 1, too (1.9).
- **Leaving out a test because it is difficult**, and not writing this down.
- **Switching everything off at an error** that does not concern the main thing.
:::

## Quick check

{{ask ch19-10}}

## Explain it yourself

{{tell ch19-10}}

## Source

- J. L. Lions and others, [Ariane 5, Flight 501 Failure: Report by the Inquiry Board](https://www-users.cse.umn.edu/%7Earnold/disasters/ariane5rep.html), Paris, July 19, 1996.
