---
chapter: 6
lesson: 8
needs:
  - "6.3 a list of requirements"
  - "1.6 the riskiest part first"
---

# What comes first, and what is left out

You are packing for a trip with one small bag. The passport must go in. The book would be nice. The second pair of boots stays at home. You decide this at home, and not at the airport when the bag does not close. A release is a small bag too.

## Four words

::: rule MoSCoW
**Must:** without it, the release makes no sense or is not safe. **Should:** important, but there is a way around it. **Could:** nice, if there is time. **Won’t:** not this time.
:::

The small letters o are only there so that you can say the word. The names come from Dai Clegg.

For Maya’s team:

- **Must:** assign a task, notify the person, keep the work of a team private.
- **Should:** the overview. Until then, she can look at each person’s list.
- **Could:** notifications by e-mail.
- **Won’t:** the chat.

Why is privacy a *Must*, although nobody would praise it? Because a program that shows client work to strangers is worse than no program.

{{sim bag}}

## Value and effort

Importance is only half of it. What does it cost?

| | Little work | Much work |
|---|---|---|
| **Large value** | Do it first: assign and notify | Plan it well: private teams |
| **Small value** | If there is time: the e-mail | Do not do it: the chat |

These are rough guesses, and that is fine. The table is there to start a conversation.

## Small additions

“While you are at it, could it also send a text message?” Each wish like this is small. After ten of them, the work has doubled, and nobody ever decided that it should.

::: rule Scope creep
**Scope** is what belongs to a release. **Scope creep** means that it grows by many small additions, without a decision.
:::

The answer is not to refuse everything. People learn while they work, and new ideas can be better than old ones. The answer is a rule:

1. Each new wish is welcome. It gets a number and goes on the list.
2. It comes into *this* release only if something of about the same size goes out.
3. The person who owns the priorities decides, and it is written down.

::: example In the middle of the release
Maya: “We need comments on tasks after all.”

A good answer: “Good idea, I have written it down. It is about four days. We could take out the e-mail notifications, which are about the same. Or it goes into the next release. What do you prefer?”

It is her decision, and she can see the price.
:::

::: why
Time, money and scope hang together. If the date and the budget are fixed, the scope must be able to move. If nobody moves it, something else gives way in silence: the quality. Tests are skipped, and you pay for it later.
:::

::: mistakes
- **Everything is a Must.** Then nothing is, and the choice is made in the last week, in a hurry.
- **Developers alone set the priorities.** They know the effort. The stakeholders know the value.
- **Forgetting the “Won’t” list.** It saves you the same discussion every week.
:::

## Quick check

{{ask ch6-8}}

## Explain it yourself

{{tell ch6-8}}
