---
chapter: 14
lesson: 6
needs:
  - "14.5 transactions are isolated"
  - "13.6 two requests overlap"
---

# Two hands, one lamp

There is one piece of cake left. Ana looks into the kitchen and sees it. She goes to get a plate. Meanwhile, Ben looks in, sees it, and eats it. Ana comes back with her plate. What she had seen was true. It was only not true *any more*.

## The lost lamps

A shop has ten lamps. Two people sell at the same time:

| Time | Sale A | Sale B | In the database |
|---|---|---|---|
| 1 | reads: 10 | | 10 |
| 2 | | reads: 10 | 10 |
| 3 | writes 10 − 3 = 7 | | 7 |
| 4 | | writes 10 − 4 = 6 | **6** |

Seven lamps are sold. There should be three left, and the database says six. The sale of A has been overwritten. No error, no message.

::: rule Lost update
Two requests read the same value, both calculate, and both write. The second one overwrites the first. This is called a **lost update**.
:::

{{sim lamps}}

## Another kind: both are right, and together wrong

A hospital has a rule: at least one doctor is on duty. Ana and Ben are both on duty. At the same moment, both want to go home.

- Ana’s request looks: two are on duty. She may go.
- Ben’s request looks: two are on duty. He may go.

Nobody has overwritten anything, because each one changed only their *own* row. But now nobody is on duty. This is called **write skew**. Keep it in mind. We will find it in TaskFlow.

::: example What a transaction does here
Does a transaction not help against this? It depends. Databases offer *levels of isolation*. The strictest one is called **serializable**: the result is as if all had come one after the other. In many large databases, the usual level is weaker, because it is faster, and a lost update is possible there *in spite of* a transaction.

SQLite is strict: only one may write at a time. But you must begin the transaction **before** you look, and not only before you write.
:::

::: why
Is this not very rare? For one user, yes. The gap between reading and writing is perhaps 5 milliseconds. But with many users, it is opened thousands of times a day. And some gaps are long: between opening a form and saving it, there can be half an hour.
:::

::: mistakes
- **“I check it right before.”** Between *right before* and *now*, there is still time.
- **Searching for the mistake with a single user.** You will not find it.
- **Trusting that the database takes care of it.** Look up its usual level of isolation.
:::

## Quick check

{{ask ch14-6}}

## Explain it yourself

{{tell ch14-6}}
