---
chapter: 1
lesson: 5
needs:
  - "1.2 qualities pull against each other"
  - "1.4 the clinic and its goal"
---

# Trade-offs and decisions

The clinic knows its goal. Now it must choose: should reminders go out as text messages or as e-mails? Each has a real advantage, and each has a real price. Engineers often have to make choices like this. The hard part is to make them on purpose, and in a way that others can follow.

## Name what you give up

::: rule Trade-off
A **trade-off** is a choice in which you get more of one thing and accept less of another.
:::

| | Text message | E-mail |
|---|---|---|
| **You get** | Many people read it soon | It costs very little per message, and it can be long |
| **You give up** | Each message usually costs money, and it must be short | It may be read too late or land in the spam folder |

If somebody tells you that a solution has no disadvantage, be careful. Usually it means that nobody has found the disadvantage yet.

## A table that shows your thinking

When several things matter, a **decision matrix** helps. You do four steps:

1. List the things that matter, such as cost.
2. Give each one a **weight**: how much does it matter to *us*?
3. Give each option a **score** for each thing.
4. Multiply every score by its weight, and add the results for each option.

::: example Work out one total by hand
Take the text message. Its scores are 5, 2, 3 and 3. The weights of the clinic are 3, 2, 1 and 2.

5 × 3 + 2 × 2 + 3 × 1 + 3 × 2 = 15 + 4 + 3 + 6 = **28**
:::

{{sim matrix}}

With the clinic’s weights, the totals are 28 for text messages, 26 for e-mail, and 33 for the mix of both. So the mix wins.

But the total is not the decision. The scores are opinions, written as numbers. The value of the table is that everyone can see the reasons. If the manager says “cost matters more”, you change one weight, and all of you see what happens.

::: example The winner is ahead by one point
Your table says that option A wins by 1 point. Should you just take A?

Look closer first. The two options are nearly equal, so the result rests on one or two opinions. Find the weight or score that would turn the result around, and talk about exactly that one.
:::

## Two kinds of doors

Not every decision deserves a table. Jeff Bezos of Amazon described a helpful picture in his letter to shareholders for 2015. Some decisions are **two-way doors**: if you do not like the other side, you walk back. Others are **one-way doors**: coming back is very hard or impossible.

{{sim doors}}

- **Easy to undo?** Decide quickly, try it, and learn.
- **Hard to undo?** Slow down. Compare options, collect evidence, ask others, and write the decision down.

Many decisions lie between the two. A database is easy to replace in the first week. After five years, with a lot of data and other programs that depend on it, the same change can take months. A door can close slowly.

## Write the important ones down

::: rule Decision record
A **decision record** is a short note about one important decision: why it was needed, which options there were, what you chose, and what follows from it. Many teams call it an *architecture decision record*, or **ADR**.
:::

Half a page is enough:

```text
ADR 1: How to send reminders
Status: accepted, 2026-12-31

Context
  1 in 8 appointments is missed. The goal is 1 in 16.
Options
  A: text message
  B: e-mail
  C: text message, or e-mail without a mobile number
Decision
  C. It reaches the most patients, and it is read in time.
Consequences
  + almost every patient gets a reminder
  - we need a contract with a text message service
  - we must build and test two ways of sending
```

Look at the last two lines. A good record also names the disadvantages. In two years, a new colleague will wonder: “Why on earth do we send messages in two ways?” This note answers her.

::: mistakes
- **Hiding the disadvantage of your favorite option.** It will show up anyway, and then people trust you less.
- **Changing the weights until the result is the one that you wanted.** Choose the weights before you look at the totals.
- **Treating every decision the same.** Then you are slow with small things and too quick with the ones that you cannot undo.
:::

## Quick check

{{ask ch1-5}}

## Explain it yourself

{{tell ch1-5}}

## Sources

- Jeff Bezos, [2015 letter to shareholders](https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm), Amazon.
- Michael Nygard wrote the text that made decision records popular, “Documenting Architecture Decisions” (2011). More examples are at [adr.github.io](https://adr.github.io/).
