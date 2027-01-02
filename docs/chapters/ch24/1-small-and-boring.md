---
chapter: 24
lesson: 1
needs:
  - "21.2 main can always be delivered"
  - "22.1 small steps"
---

# Small and boring

Two people move to another apartment. The one carries everything on one Saturday: 80 boxes, ten friends, a truck. In the evening, the box with the keys is missing. In which one was it? The other one lives around the corner. She takes one bag along each evening. If something is missing, it was in yesterday’s bag.

## Why deliveries hurt

Many teams deliver every three months. It is a big day. There is a list with 40 steps, somebody orders pizza, and nobody makes plans for the weekend. Because it is so unpleasant, they do it rarely. Because they do it rarely, each one is larger. And because it is larger, it is more unpleasant.

::: rule If it hurts, do it more often
In **small** pieces, and let a **machine** do the steps. If something breaks, it was the last small change.
:::

{{sim suspects}}

## Three words that are often mixed up

| | Means |
|---|---|
| *Continuous integration* (CI) | Everybody brings small changes to `main` often. Each one is built and tested by a machine |
| *Continuous delivery* (CD) | Each change on `main` is ready to be delivered. **A person** presses the button |
| *Continuous deployment* (CD, too) | Nobody presses. What is green goes to the users |

The second one is a good aim for almost everybody. The third one needs very good tests, and somebody who notices at once if something is wrong (Chapter 29).

## Fast or safe?

It sounds as if you had to choose. For many years, a research group named *DORA* has been asking thousands of teams: How often do you deliver? How long does a change take? How often does it go wrong? How quickly is it repaired? Again and again, the result was: whoever is good at the first two is, in most cases, good at the other two as well. Speed and safety come from the same source: small steps, and machines that check them.

::: example A delivery that nobody notices
It is Tuesday, 10:20 in the morning. Ana presses “Squash and merge”. Eleven minutes later, the overdue list is with the users. She is drinking coffee at the time. Nobody has ordered pizza. “Boring” is the greatest compliment that a delivery can get.
:::

::: why
Would it not be safer to collect changes, and to test everything thoroughly once? It feels like this. But 80 changes influence each other, and nobody can test all combinations. And if something breaks, you have 80 suspects, and the one who wrote it has been thinking about something else for weeks. With one change, you have one suspect, and he still remembers it.
:::

::: mistakes
- **Delivering on Friday at 6 p.m.** Not because Friday is bad. Because then, nobody will look at it.
- **A machine for delivering, without tests.** It delivers your mistakes faster.
- **Judging people by these numbers.** You know what happens (22.6).
:::

## Quick check

{{ask ch24-1}}

## Explain it yourself

{{tell ch24-1}}

## Source

- DORA, [Software delivery performance metrics](https://dora.dev/guides/dora-metrics/).
