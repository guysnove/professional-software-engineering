---
chapter: 28
lesson: 6
needs:
  - "28.2 a key"
  - "28.5 a message appears again"
---

# It came twice

The mail carrier rings. Nobody opens. He puts the package in front of the door and writes a note. But he forgets to check it off on his list. The next day, a colleague sees: not delivered! And brings a second one. Nobody has done anything stupid. And you have two blenders.

## What a queue can promise

| Promise | Means | The danger |
|---|---|---|
| *At most once* | Send it, and forget it | It may get lost |
| *At least once* | Again and again until “done” has come | It may come **twice** |
| *Exactly once* | | Nobody can promise this with the network alone |

Almost all queues choose the second one. It is the right choice: you can recognize something double. You cannot recognize something that is missing.

::: rule At least once, and recognize it
Expect that **each** message can come twice. Give each one a number. And the receiver writes down which ones he has done.
:::

Together, this feels like “exactly once”. You have built it yourself, out of two parts.

{{sim twice28}}

## How do you recognize it?

- **Naturally harmless:** “The address of customer 7 is now …” May come ten times.
- **A list of numbers that are done** (*inbox*). Is it in there already? Then only say “done”, and do nothing.

With the list, there is a trap. When do you write the number down?

1. *Before* the work: if you fall over in between, it is in the list, and has never been done. Lost.
2. *After* the work: if you fall over in between, it is done, and not in the list. Double.
3. **Together** with the work, in **one transaction**: both or neither. This works if the work is a change in the same database.

And if the work is an e-mail? It cannot be put into a transaction. An e-mail that has been sent cannot be taken back. So there, you have to choose between 1 and 2.

## And in the wrong order

If a message is tried again later, others overtake it. So “Order canceled” may arrive before “Order placed”. Do not rely on the order. Put in a version or a time, and ignore what is older than what you know already.

::: example What would be worse?
For TaskFlow, we have chosen number 2: “Rather twice than never.” A double reminder is a small nuisance. A missing one is a missed date. With payments, one decides the other way around, or much better: one uses a key that the *bank* knows, too. Always ask what would be worse. This is not a technical question. Ask the people who will have to live with it.
:::

::: why
Why can nobody promise “exactly once”? Think of the letter from lesson 1. The sender has to decide, when it is silent: send it again, or not? If yes, it may be twice. If not, it may be never. There is no third button. Whoever advertises “exactly once” means: “We recognize doubles for you, **within** our system.” This is useful. But it ends at the border, where your e-mail leaves the house.
:::

::: mistakes
- **“That has never happened here.”** It will happen on the day with the most traffic.
- **Keeping the list of numbers forever.** Some days are usually enough.
- **Recognizing doubles by the content.** Two people may really order the same thing.
:::

## Quick check

{{ask ch28-6}}

## Explain it yourself

{{tell ch28-6}}
