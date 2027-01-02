---
chapter: 29
lesson: 5
needs:
  - "26.1 fast for whom"
  - "29.3 numbers"
---

# Good enough

How punctual must a train be? “Always!” Nobody can pay for that. Then there must be a second train next to each train, and nobody may ever repair a track. So the better question is: how often may it be late before people take the car?

## Three letters

| | Means | For TaskFlow |
|---|---|---|
| **SLI**: what we measure | Something that people **notice** | The share of requests that get an answer |
| **SLO**: what we aim at | A number and a period | 99.5 percent in 28 days |
| **SLA**: what we have promised | A contract, with money if it is broken | None |

::: rule 100 percent is the wrong aim
Nobody can reach it, and whoever tries must no longer change anything. Choose a number at which people are content.
:::

## The budget

99.5 percent of 28 days. So we **may** be down for 0.5 percent. These are about 202 minutes, a little more than 3 hours and 20 minutes. This is called the **error budget**. You may spend it: on deliveries, on experiments, on bad luck.

{{sim budget29}}

And now it gets useful, because it ends an old quarrel. Some want to build new things, others want peace and quiet. The budget decides:

- There is something **left**? Then build, deliver, dare something.
- It is **used up**? Then the next work is the one that makes TaskFlow more reliable.

Nobody has to win the argument. You look at the number.

## What each nine costs

| Aim | Down in 28 days |
|---|---|
| 99 percent | 6 hours and 43 minutes |
| 99.9 percent | 40 minutes |
| 99.99 percent | 4 minutes |
| 99.999 percent | 24 seconds |

With 4 minutes, no person can react any more. Everything must repair itself. Each further nine costs many times as much as the last one. And often, nobody notices it: if the telephone of your user has a bad connection for an hour each week, he cannot tell 99.99 from 99.999.

::: example Ask what would be bad
“How reliable should it be?” Everybody says: “Very!” Ask with a story instead: “Saturday night, it is down for two hours. Who notices it? And on Monday at 9?” For TaskFlow, the answers were: “Nobody” and “Everybody”. So we deliver in the evening, and not on Monday morning. This has improved more than any second server.
:::

::: why
Why do we measure what people notice, and not the computer? Because you can have perfect computers and unhappy people. All servers are running, and the button for signing in is broken: 100 percent, says the computer. Turn it around, as well: one of three copies has crashed, and nobody has noticed anything. Then it is work for tomorrow, and not an emergency. So measure as near to the person as possible.
:::

::: mistakes
- **Taking the number that you have today as the aim.** Perhaps nobody needs it. Perhaps it is too little.
- **Twenty aims.** Three are enough.
- **An aim without a consequence.** If nothing happens when it is missed, it is a decoration.
:::

## Quick check

{{ask ch29-5}}

## Explain it yourself

{{tell ch29-5}}
