---
chapter: 30
lesson: 7
needs:
  - "9.8 debts"
  - "30.1 ready for what"
---

# What it cannot do

On a ladder, there is a sticker: “At most 330 pounds.” Is this a bad ladder? No. It is one that you can trust, because it tells you where it ends. A ladder without a sticker does not carry more. You only find it out later.

## The most honest page

::: rule Known limits
A **known limit** is something that the program cannot do, **written down**, with the reason why this is all right today, and the moment at which it no longer is.
:::

These are some of the limits of TaskFlow:

| Limit | Why this is all right now | Look again when |
|---|---|---|
| Only one copy can run | One is enough for many times our users | It must go on running while the server is being repaired |
| Up to one day can be lost if the disk breaks | For tasks, we accept this for now | Somebody says that a day is too much |
| It has never run on a real server with real people | We have none | On the first day. Then look each hour |
| Two of five alarms do not work yet | The other three do | There is a second program to look after |

The third column is the important one. Without it, a limit is an excuse. With it, it is a decision.

{{sim limits30}}

## The third line

“It has never run on a real server with real people.” We could have left this out. The delivery was tried on a fresh computer, in containers, with a broken version, with destroyed data. That sounds so good that hardly anybody would ask.

But whoever reads the review has to decide. And for the decision, this is the most important sentence on the whole page. If it comes out later, nobody believes the other sentences any more, either.

## What belongs there, and what does not?

- A **mistake** that you know and that hurts people: repair it. Do not write it down as a “limit”.
- A **risk** that somebody must accept: write down who has accepted it. Not you alone, in the evening.
- A **wish** for later: it belongs on the list of plans.

::: example The question at the end
When the list is finished, read it to somebody who has to live with the program. And ask: “Which one of these surprises you?” If one does, you have just saved yourself a bad conversation in three months. If none does, you know that you have spoken with each other enough on the way.
:::

::: why
Does such a list not frighten people away? Some, perhaps: those for whom the program is not suitable. That is a good thing! For the others, it does the opposite. Think of the seller of the used car again. One says: “Everything is perfect.” The other one says: “The air conditioning is weak, and the tires have one more year.” From whom do you buy? Whoever names the weak points is believed about the strong ones.
:::

::: mistakes
- **No limits at all.** Then nobody has looked.
- **Hiding them** in paragraph 14 of a document.
- **Without “when”.** Then the limit stays there forever, and one day it is the cause of an incident.
:::

## Quick check

{{ask ch30-7}}

## Explain it yourself

{{tell ch30-7}}
