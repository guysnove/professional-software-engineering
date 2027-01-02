---
chapter: 16
lesson: 12
needs:
  - "15.9 growing pauses"
  - "16.7 time limits"
---

# Case study: everybody tried again

On the morning of December 7, 2021, many things stopped working in parts of the United States: streaming services, games, shops, even some vacuum cleaners and doorbells. All of them used computers of Amazon Web Services, AWS, in Northern Virginia. No cable had been cut, and nobody had attacked. The computers were busy asking each other again and again.

## What happened

AWS has described it in a report of its own. In short:

| Time (Pacific) | |
|---|---|
| 7:30 | A program automatically adds capacity to a service. This triggers an unexpected behavior: a very large number of clients inside the internal network open connections at once |
| From then on | The devices between the internal and the main network are overloaded. Answers come late or not at all. So the clients try again, and make it worse |
| 14:22 | All network devices have recovered. Some services need longer |

## Why did it not stop by itself?

The clients were supposed to wait longer and longer between their tries, as you know from lesson 15.9. This code existed, and had been tested well. But AWS found “a latent issue” in it: in exactly this situation, they did not wait enough.

*Latent* means: it had been there for a long time, and nobody had noticed.

::: rule Retry storm
If all try again at once, the repeated requests can keep a system down, even after the first cause is long gone. Growing pauses with some chance in them, and an upper limit, prevent it.
:::

{{sim storm}}

## And nobody could see it

The internal network also carried the **monitoring**: the numbers on which the engineers look when something goes wrong. So they were missing, just when they were needed most. They had to work with the logs, and it took longer.

## What you can take with you

1. **The code for emergencies runs rarely.** So it is the least tested code that you have. Let it fail on purpose, as in lesson 11.
2. **Count the tries.** Three tries on three floors are 27 (15.9).
3. **Set an upper limit** for everything: tries, time, and the length of the queue.
4. **Do not watch a system with the same system.** Chapter 29 comes back to this.

::: example In TaskFlow
If the mail server is down, TaskFlow tries three times, with two seconds in between, then gives up. And because *one* worker sends all e-mails, there is at most one try at a time, no matter how many users click. Before this chapter, each click would have knocked on its own.
:::

::: why
Would it have been better without any second try? For a moment, yes. But then each little disturbance would reach the users, and there are thousands of them each day. Trying again is right. It is like calling for help: if one person does it, it helps. If a thousand do it on the same line, nobody gets through.
:::

::: mistakes
- **“The library does this for us.”** Which pauses, how many tries, and with some chance? Look it up.
- **Looking only for the first cause.** What *kept* the trouble going for hours was something else than what started it.
:::

## Quick check

{{ask ch16-12}}

## Explain it yourself

{{tell ch16-12}}

## Source

- Amazon Web Services, [Summary of the AWS Service Event in the Northern Virginia (US-EAST-1) Region](https://aws.amazon.com/message/12721/), December 10, 2021.
