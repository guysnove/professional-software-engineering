---
chapter: 23
lesson: 1
needs:
  - "7.8 comments say why"
  - "21.5 messages that say why"
---

# Who reads this?

There is a note on the kitchen table: “The thing is in the other place. Do it as last time.” For the one who wrote it, this is perfectly clear. For the person who is feeding the cat this week, it is not. The note is not too short. It was written for the wrong person.

## Two questions before the first word

::: rule Reader and next step
Before you write, answer two questions: **Who** will read this? And **what do they want to do next?** Everything that does not help with this step may go.
:::

| Who | Wants | Does not want |
|---|---|---|
| Cleo, first day | Get it running | The history of the project |
| A developer in another company | One example that works | How it looks inside |
| You, at night | Which command, now | An introduction |
| Maya | When, and what it costs her | The word “database” |

The same fact, four texts. This sounds like more work. But each of them gets short, because you leave out what the other three need.

{{sim readers}}

## What it costs if nothing is there

Nobody notices missing documents at first. You pay for them later, in small coins:

- Cleo needs three days instead of one, and disturbs somebody every half hour.
- Somebody “tidies up” a strange line that was there for a good reason.
- Each half year, the team discusses the same question again, because nobody knows how it was decided.
- At night, somebody tries out commands.

::: example One sentence in the right place
In TaskFlow, there is the line `if (task.DueDate < today)`. Is today overdue? Since Chapter 21, there is a comment, a test and a sentence in the requirement: “A task that is due today is not overdue yet.” Nine words of text. They save each later reader the same ten minutes.
:::

## Less is more

A wrong document is worse than none, because somebody **believes** it. So each page that you write has to be looked after, like a plant. Ten that are alive are better than a hundred of which half have died, and nobody knows which half.

::: why
Would it not be enough if the code were so clear that nobody needs any text? For the question “**what** does it do?”, this is a good aim. But code cannot say what you did **not** do, and why. It does not say for whom the program is, or that you tried it another way first, and that went wrong. This is in your head. And one day, you will be on vacation.
:::

::: mistakes
- **Writing for yourself.** You already know it.
- **Writing everything down.** Then nobody finds anything.
- **“We will do it at the end.”** At the end, nobody remembers why.
:::

## Quick check

{{ask ch23-1}}

## Explain it yourself

{{tell ch23-1}}
