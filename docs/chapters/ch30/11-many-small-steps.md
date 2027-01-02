---
chapter: 30
lesson: 11
needs:
  - "30.10 your turn"
---

# Many small honest steps

In the first lesson of this book, there was a shop with a rule written down in two places. On a Friday, somebody changed one of them. Nobody had been stupid. The program had simply not been built for the day after. Since then, everything was about this day.

## One loop

If you look back, each of the thirty chapters was the same small circle, each time from another side:

{{fig ch30-loop | A circle of four boxes: a small change, prove it, write down why, watch it. From the last one, an arrow goes back to the first one | The loop behind all the chapters}}

- **A small change.** So small that you can understand it, and take it back.
- **Prove it.** With a test, a measurement, a try. Not with a feeling.
- **Write down why.** For the one who comes after you. Often, this is you.
- **Watch it.** With real people. They will show you what comes next.

::: rule What lasts
Software lasts if the **next** change is easy, for somebody who was not there.
:::

{{sim loop30}}

## What has become of TaskFlow?

| | At the beginning | Today |
|---|---|---|
| Structure | One project | Four, with borders that a test watches over |
| Tests | 41 | 273 |
| A mistake in the delivery | Somebody notices it | It takes itself back |
| The mail server is gone | E-mails are lost | They wait |
| Something breaks at night | Nobody knows it | Somebody is called, and has instructions |
| For the users | The links from before | Still work |

It has become larger, and yet easier to change. This does not happen by itself. The usual direction is the other one.

## What we got wrong

You have read it along the way: a check for dangerous packages that reported them and never stopped anything. A recipe that nobody had cooked. A test that waited for twelve million ticks. An alarm that stayed silent, a backup that did not exist, a green line that was not true. We left all of this in the book on purpose.

Because this is what the work looks like from the inside. Good engineers do not make fewer mistakes because they are cleverer. They build things in such a way that mistakes **show** early, are small, and can be taken back. And they tell each other about them.

::: example One habit
If you take only one thing with you, take this one. Next time you are about to say “That works”, stop for a second, and ask yourself: **“How do I know?”** Sometimes you will have a good answer. Sometimes you will quietly go and have a look. Thirty chapters fit into this one question.
:::

::: why
Will all of this still be true in ten years? The tools, no. .NET will have another number, and somebody will have invented something better than containers. More and more code is written by machines. But somebody has to know what the program **should** do, and for whom. Somebody has to ask how we know that it does. And somebody has to take responsibility when people rely on it. These are questions for people, and they do not get old.
:::

::: mistakes
- **Wanting to do everything at once from tomorrow on.** Choose one thing. Next month, a second one.
- **Using the rules as a weapon** in reviews. They are there to help.
- **Forgetting the people.** You do not build software. You help somebody, with software.
:::

## Quick check

{{ask ch30-11}}

## Explain it yourself

{{tell ch30-11}}
