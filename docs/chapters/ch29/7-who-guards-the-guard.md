---
chapter: 29
lesson: 7
needs:
  - "24.9 health after delivering"
  - "29.6 alarms"
---

# Who guards the guard?

A miner takes a small lamp with him. As long as it is burning, the air is good. It does not call “Danger!” It simply goes **out**. And he notices it, because he is used to the light. This is a completely different kind of alarm: not “something has come”, but “something is missing”.

## From outside

A program that has crashed cannot send a message that it has crashed. And if the whole computer is gone, a guard on the same computer is gone, too.

::: rule Do not watch a system with itself
The guard must run **somewhere else**: on another computer, on another network, and with another way to send its message.
:::

At Amazon in December 2021, this went wrong: the systems for watching were hanging on the same network that was overloaded (16.12). So the people had to search in the dark.

{{sim guard29}}

## Two questions that sound the same

“Are you well?” Who asks this, and what does he do with the answer?

- **The machine** that restarts TaskFlow, or goes back to the old version. It asks: “Would a restart help?”
- **The person** who looks after it. She asks: “Is there anything that I should take care of?”

If the mail server is gone, the answers are different! A restart does not help. But somebody should have a look. So TaskFlow has two addresses:

| | `/health` | `/health/details` |
|---|---|---|
| For | Machines that restart | The guard, and people |
| Checks | It is alive, and it reaches its database | In addition: do the e-mails get out? |
| If the mail server is gone | `Healthy` | `Degraded` |
| Who may see it | Everybody | Only whoever has the key |

{{code taskflow-ch29/TaskFlow/Monitoring/OutboxCheck.cs 9-14}}

If both were on **one** page, this would happen: the mail server stumbles. TaskFlow is “unhealthy”. So it is restarted. Again and again, for an hour. From a small problem, we would have made a big one.

## The signal that is missing

The backup runs every night. At the end, it says “done” to a service on another computer. If this message has **not** come by 6 o’clock, the service raises the alarm. This is called a *dead man’s switch*, after the handle in a train that the driver has to hold down.

It is the only way to notice something that **does not happen**: a job that was never started, a guard that is asleep, e-mails that nobody is sending. Our guard does it as well: if you give it an address, it reports there every five minutes: “I am still here.”

::: example What does your program do in secret?
Write down everything that runs in the background: the backup, the reminders, the cleaning up, the renewal of the certificate. Next to each one: “If this had not run for two weeks, how would I notice it?” Very often, the honest answer is: “Not at all.” A certificate that is not renewed is noticed by everybody, on one single day.
:::

::: why
And who guards the service that waits for the signals? Another one? At some point, this has to end. It ends with the person: two guards that know each other are enough in practice, because it is very unlikely that both fail at the same time. And once a quarter, you pull the plug on purpose, and see whether the phone rings. An alarm that has never been tested is a hope.
:::

::: mistakes
- **`/health` always says “Healthy”**, because it checks nothing. Or it checks everything, and restarts because of a mail server.
- **The guard sends its alarm by the same mail server** that it is watching.
- **Details for everybody.** Whoever wants to attack you would like to read along.
:::

## Quick check

{{ask ch29-7}}

## Explain it yourself

{{tell ch29-7}}
