---
chapter: 26
lesson: 1
needs:
  - "6.4 put a number on it"
  - "5.10 time grows with the data"
---

# Fast for whom?

“My car is fast.” On the motorway? With five people and luggage? Uphill? In the snow? A car dealer who only says “fast” has told you nothing. And still, this is exactly what is written in many lists of requirements: “The application must be fast.”

## Five questions

::: rule A requirement for speed
It says **which action**, with **how much data**, under **which load**, **how fast for how many of the answers**, and on **which computer**.
:::

| Before | After |
|---|---|
| “The list must be fast” | “For a user with **2,000 tasks**, **95 of 100** answers of the **list** come within **100 milliseconds**, with **5 users at once**, on our measuring computer” |

The second sentence is ugly. But two people who read it cannot argue any more about whether it is fulfilled. They measure.

{{sim carfast}}

## How fast is fast enough?

It depends on what somebody is doing. Some rough values that have proven useful:

| A person waits | Feels like |
|---|---|
| 0.1 seconds | “At once” |
| 1 second | “A moment.” The train of thought does not break |
| 10 seconds | “What else did I have to do?” Now he is gone |

So 20 instead of 80 milliseconds is something that nobody notices who is looking at the page. It may still be worth it: the same server can then serve four times as many people.

::: example The five sample tasks
Each test of TaskFlow uses a handful of tasks. Each developer has a handful of tasks, too. In this world, everything is fast, and it was so for 25 chapters. Maya has been working with it for two years, and has 2,000. She is the only one who knows that the list is slow. And she believes that it has to be like this.
:::

::: why
Why not simply “as fast as possible”? Because there is no end to it. Each further millisecond costs more than the one before, and usually makes the code harder to read. With a number, you know when you may **stop**. This is at least as valuable as knowing when to begin.
:::

::: mistakes
- **Measuring with your own five entries.**
- **A number without conditions:** “It takes 80 milliseconds.”
- **Making something faster that nobody is waiting for.**
:::

## Quick check

{{ask ch26-1}}

## Explain it yourself

{{tell ch26-1}}
