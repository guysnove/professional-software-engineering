---
chapter: 30
lesson: 5
needs:
  - "29.9 a backup is what you get back"
  - "30.2 two halves"
---

# TaskFlow: what is missing?

Sherlock Holmes once solved a case because of a dog. What had the dog done in the night? Nothing. It had not barked. This was the clue: everybody had looked at what was there. Nobody had noticed what was **missing**.

## The hole in our own instructions

In the last chapter, we wrote a page with instructions. In it, there is a calendar. “Each month: bring back a backup on another computer, and sign in there.” A sensible sentence. We were proud of it.

While preparing this review, we wanted to do exactly that. So: where is the backup?

There was **none**. There was no script, no command, nothing. In 29 chapters, nobody had built it. All tests were green, and all documents led somewhere. No check had turned red, because no check looks for something that does not exist.

::: rule Ask for what is not there
Tests check what you have thought of. For the rest, you need a **list** that somebody else has made, and the question at each point: “Where is ours?”
:::

## So we built it

Not with “copy the file”. Somebody may be writing at this very moment, and then half of the copy would be old, and the other half new. SQLite can do it properly, and make a copy of a single moment:

{{code taskflow-ch30/TaskFlow.Infrastructure/Data/Backup.cs 18-27}}

Three things are easily forgotten:

- **The keys.** With the database alone, everybody would be signed out. So they go along.
- **Half a backup.** The folder is called `….unfinished` until everything is in it. Only then does it get its real name.
- **The good news.** At the end, the script reports: “It has worked.” If this message is missing, there is an alarm (29.7).

And in the review, it gets serious. TaskFlow runs, somebody has registered. Backup. Then the script **deletes the whole folder with the data**, puts the backup there, starts TaskFlow, and looks whether the person is still there:

```text
ok       a backup can be made               Saved: …/taskflow-20270102-180621
ok       and brought back                   destroyed, and 1 account(s) brought back
```

Now it is a backup.

{{sim missing30}}

## A list to borrow

| Area | One question |
|---|---|
| What it should do | Which wish have we never written down? |
| Structure | What may nobody change without asking? |
| Data | What happens if the disk breaks **now**? |
| Other services | What can people still do if this one is gone? |
| Safety | What could somebody do with it who means harm? |
| Speed | With how much data have we measured? |
| Delivery | When did we last go back? |
| Operation | Who is told, and what does this person do then? |
| People | Who can do this if you are on vacation? |
| Law and decency | Which data about people do we keep, and for how long? |

::: example The list grows
After each surprise, add a question. This is how the lists of pilots came about, and those of surgeons: behind almost every line, there is a day on which something went wrong. Our list now contains: “Show me the backup that you brought back last month.” It was not there yesterday.
:::

::: why
Why had nobody noticed it in all these chapters? Because each chapter asked: “Is **this** right?” And it was. The question “What is still missing for the whole?” belonged to nobody. In teams, it is the same. Each person does their part well, and the gap is exactly in between. So somebody has to step back from time to time and look at the whole. This is what a review is for.
:::

::: mistakes
- **Only checking what is there.**
- **Writing the sentence into the instructions**, and believing that it has been done.
- **Filling in the list alone**, at your desk. Ask somebody from outside.
:::

## Quick check

{{ask ch30-5}}

## Explain it yourself

{{tell ch30-5}}
