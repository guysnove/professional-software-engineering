---
chapter: 29
lesson: 6
needs:
  - "29.5 what people notice"
---

# When may the phone ring?

In the house across the street, an alarm system is howling. For the third time this week. Does anybody call the police? Somebody closes a window. An alarm that is usually wrong is worse than none: it has taught everybody not to listen.

## Two kinds

::: rule Each alarm needs a person who does something
If nobody has to do anything, it is not an alarm, but a number on a page. If somebody has to, but not at night, it is a note for tomorrow.
:::

| | Wake somebody | A note for tomorrow |
|---|---|---|
| When | People are suffering **now**, and it will not go away by itself | It will become a problem |
| For example | TaskFlow does not answer | 1 e-mail has been given up. The disk will be full in a week |

{{sim phone29}}

## A good alarm

1. **It reports what people feel**, and not the cause. “3 of 100 requests fail” instead of “The processor is at 90 percent”. A busy processor is perhaps just working hard. And there are a hundred causes, but only a few symptoms.
2. **It waits a moment.** A single failure can be chance. Two in a row, or 5 minutes, say more.
3. **It says what to do.** It contains a link to instructions (*runbook*): a few numbered steps, for a tired person.
4. **It comes once.** And once more when it is over. Not 120 times an hour.

This is the heart of our guard for TaskFlow:

{{code taskflow-ch29/Deploy/watch.sh 8-10}}

{{code taskflow-ch29/Deploy/watch.sh 17-20}}

`bad` counts the failures in a row. At exactly 2, and not at 3, 4, 5, a message is sent.

## The page for the instructions

For each alarm, there is a section in `docs/operations.md`. For “TaskFlow does not answer”, it begins like this:

1. Was something delivered in the last hour? **Go back first**, and understand later.
2. Is the process running? If not, the last lines of the log say why.
3. Is the disk full?

And a test checks that there is a section for each alarm. Nobody should find an empty page at three in the morning.

::: example Clean up the alarms
Once a month, go through all alarms that have come. For each one: “What did we do?” If the answer is “nothing” twice, delete it, or make it a note. Teams that do this often end up with less than half of their alarms, and notice **more**. It feels dangerous to delete one. But an alarm that everybody ignores protects nobody already now.
:::

::: why
Why not simply set the limit lower, so that we really miss nothing? Because there are two kinds of mistakes, and they cost something on both sides. Too sensitive: false alarms, tired people, ignored messages. Too insensitive: the users notice it first. You cannot avoid both completely. So begin with a few, and after each incident ask: “Which alarm should have come?” And after each false one: “What should it have waited for?”
:::

::: mistakes
- **An alarm to “everybody”.** Then everybody thinks that somebody else will do it.
- **Without instructions.**
- **Silencing it** with “I know this one already”.
:::

## Quick check

{{ask ch29-6}}

## Explain it yourself

{{tell ch29-6}}
