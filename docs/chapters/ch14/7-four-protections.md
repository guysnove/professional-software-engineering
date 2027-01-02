---
chapter: 14
lesson: 7
needs:
  - "14.6 lost update and write skew"
---

# Four protections

Two people want to write on the same sheet of paper. They could take turns. Each could write the date on the sheet and check at the end whether it is still the same. Or nobody writes himself, and both call out to a secretary: “add four!”. Each of these works, and each fits another situation.

## The lamps again

{{code 14/Lamps/Program.cs 9-17}}

{{output lamps}}

## Which one when?

::: rule Choose the protection
1. **A constraint**, if the rule can be written as one.
2. **One statement in the database**, if you only set or count something.
3. **A version**, if a person looks at it for some time.
4. **Taking turns**, if you must look first and then write.
:::

**One statement:** `UPDATE Products SET Stock = Stock - 4`. Nobody reads before. The database calculates with the value that is there *now*.

**A version:** the row has a number that grows with each save. You say: “Save this, if the version is still 1.” If it is 2, somebody else was there, and nothing is written. This is called *optimistic*: we hope that nobody comes, and we notice if somebody does.

**Taking turns:** whoever comes first gets a *lock*, and the others wait. This is called *pessimistic*. Keep it short, because all others are standing in line.

{{sim protect}}

## And what does the user see?

If a version does not fit, somebody must decide. Do not simply save again, or the first person loses his work. TaskFlow’s form for editing does this:

- It says what has happened, in plain words.
- It shows what the other person has saved.
- It **keeps** what you have typed.
- You may save again, and now it counts.

::: example Two locks, and nobody moves
Ana sends money to Ben, and at the same time, Ben sends money to Ana. The first transfer locks Ana’s account and waits for Ben’s. The second one locks Ben’s and waits for Ana’s. Both wait forever. This is a **deadlock**.

The database notices it and stops one of the two. The remedy: lock in the same order everywhere, for example the smaller account number first.
:::

::: why
Why is a version the usual choice for forms? Because you cannot lock a task while somebody has a form open. He may go to lunch. And two people editing the same task in the same minute is rare. If it became frequent, you would have to think again.
:::

::: mistakes
- **Trying again automatically after a conflict of a *person*.** This only overwrites more slowly. Trying again is right if the database says “busy” or “deadlock”.
- **Reading in C#, calculating, writing back**, for a simple counter.
- **`lock` in C#.** It helps only inside one process. With two servers, each has its own.
:::

## Quick check

{{ask ch14-7}}

## Explain it yourself

{{tell ch14-7}}
