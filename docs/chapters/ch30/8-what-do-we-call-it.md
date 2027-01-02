---
chapter: 30
lesson: 8
needs:
  - "15.1 an API is a promise"
  - "21.6 three numbers"
---

# What do we call it?

Twenty-nine chapters of work! Accounts for projects, a search, reminders, an outbox, a new structure from the foundation up. This deserves a large number. Version **2.0**! It would look wonderful on the first page. But who is this number really for, and what do these people want to know from it?

## The number is not for us

::: rule Semantic versioning
**A.B.C.** The third one goes up if something was only **repaired**. The second one if there is something **new**, and everything old goes on working. The first one if somebody who relies on the program has to **change** something.
:::

You know this from Chapter 21 (21.6). There, it was about repairing an old version. Here, it is about honesty: the number does not say how much work it was. It answers the one question that the others have: “May I simply update, or do I have to read something first?”

{{code 30/Version/Program.cs 5-11}}

{{output version}}

Look at the last line: one thing that breaks is enough, no matter how many good things there are in addition.

{{sim number30}}

## And TaskFlow?

We went through all changes, and asked each time: must anybody do something? The links work. The settings are the same, and the new ones are voluntary. The programs that use the API go on working, because a test has watched over this since Chapter 15. The database only gets new tables and columns, and the older version runs with it, too.

Nobody has to do anything. So the honest name is **1.1.0**. It is a little disappointing. And it is the best compliment that this number can give: in 29 chapters, we have turned everything inside out, and nobody had to notice it.

## What is new, and for whom?

A release needs a few sentences, too (*release notes*). Three groups read them, with three questions:

- **Users**: “What can I do now that I could not do before?”
- **Programs that use our API**: “Does mine go on working?”
- **Those who run it**: “What do I have to do? Can I go back?”

In `CHANGELOG.md`, it now begins with the most important sentence: “You do not have to change anything.”

::: example From the log of Git?
Some tools put the messages of all changes together and call it “release notes”: “fix tests”, “rename class”, “really fix tests”. Nobody can use this. What matters to the users is not what **you** have done, but what has changed for **them**. “Long lists come in pages of 50, and are much faster.” For this, somebody has to think for a quarter of an hour. It is worth it, because hundreds of people save that time.
:::

::: why
Why is it so bad to choose the number too small? Because others have built machines that trust it. Many projects take over updates of the third number automatically. If something breaks in a “1.0.4”, it breaks in the middle of the night, for people who have done nothing wrong. And too large? Then nobody updates, out of fear, although it would have been easy. In both cases, the number has lied.
:::

::: mistakes
- **A large number for the advertisement.**
- **“Nobody uses that anyway.”** With enough users, somebody uses everything.
- **Changing what has been released.** 1.1.0 stays 1.1.0. If something is wrong, there is a 1.1.1.
:::

## Quick check

{{ask ch30-8}}

## Explain it yourself

{{tell ch30-8}}
