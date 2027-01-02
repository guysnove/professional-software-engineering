---
chapter: 28
lesson: 8
needs:
  - "27.4 how old may it be"
  - "14.5 all or nothing"
---

# Two truths at the same time

Your grandmother’s birthday is moved to Sunday. You call everybody, one after another. For an hour, there are two truths in the family: some believe Saturday, and others know about Sunday. In the evening, all know it. Was this bad? No. Unless somebody bought a train ticket in this hour.

## How quickly does everybody know?

::: rule Consistency
**Strong**: after a change, everybody sees the new value at once. **Eventual**: for a while, some still see the old one. If nobody changes anything more, in the end all see the same.
:::

Within **one** database, in **one** transaction, you have the strong kind, for free. As soon as there are two places (a cache, a copy, a second service), you usually get the other one. And this is not a defect. It is a choice, and you should make it **on purpose**, for each kind of data:

| In TaskFlow | May be old? |
|---|---|
| Ana’s list | No. She works with it |
| The numbers in the menu | 30 seconds |
| An e-mail | Some seconds, and up to an hour if the mail server is gone. But it must not get **lost** |
| Who may see a task | No |

{{sim birthday}}

## When the line is cut

Two shops, one stock, one last chair. The line between them breaks. In each shop, there is a customer who wants it. What do they do?

- **Sell it.** Both go on working. Perhaps it is sold twice, and somebody has to apologize.
- **Refuse.** “Our system is not available at the moment.” Nothing is wrong, and nobody gets a chair.

There is no third way. This is the famous *CAP theorem*, in a few words: as long as the line is cut, you have to choose between **answering** and **being sure**. With an intact line, you do not have to choose.

And now it gets interesting, because there is no right answer, only a suitable one:

- A shopping cart: answer. Too much in it is no drama.
- The last seat in a plane: airlines sell it twice on purpose, because it is cheaper to apologize now and then.
- Your bank balance: an ATM without a connection often still gives you a small amount. The bank has decided that an angry customer is more expensive.

::: example Ask the right person
“Should this be strongly or eventually consistent?” No customer can answer this. Ask differently: “If two people buy the last ticket at the same moment, and we notice it only ten seconds later: what would you like us to do?” You will be surprised how often there has been an answer for a long time. “Then we call one of them.” People could do business long before there were transactions.
:::

::: why
Why not simply always take the strong kind? It is easier to think about! Yes. And as long as all your data is in one database, do it. It gets expensive when there are several places: each change must wait until all have confirmed it. If one is far away, it takes long. If one is gone, nothing works at all. So you pay with speed, and with failures. For some data, this is the right price. But not for all.
:::

::: mistakes
- **Not noticing** that there are two truths by now.
- **Calculating with an old value**, and writing the result back.
- **Hiding it from the user.** “This can take a minute” is a good sentence.
:::

## Quick check

{{ask ch28-8}}

## Explain it yourself

{{tell ch28-8}}
