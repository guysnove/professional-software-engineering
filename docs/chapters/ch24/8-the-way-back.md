---
chapter: 24
lesson: 8
needs:
  - "24.7 ways to replace a version"
  - "14.10 add first, remove last"
---

# The way back

Before mountain climbers go up, they agree: “At 2 p.m., we turn around, wherever we are.” They decide this in the morning, in the valley, with clear heads. At the top, in the wind, with the summit in front of them, nobody decides well any more.

## Decide it beforehand

::: rule Going back is part of the plan
Before you deliver, it is clear: **how** do we notice that it is wrong? **How** do we get back? And **who**, or what, decides it?
:::

Best of all, a machine decides. The old version is still there, in its own folder. The new one is started and asked: “Are you healthy?” If no good answer comes within 20 seconds, the old one runs again. Nobody has to be woken up, and nobody has to be brave.

This is easy for **code**. A folder next to another one. But …

## The data does not go back

Version 2 calls the title `Name` instead of `Title`. Its migration renames the column. It starts, everybody works with it. After an hour, somebody notices an error. Back to version 1! It looks for the column `Title`. It does not exist any more. Now both are broken.

So do it in several steps. You know them from Chapter 14 (14.10). There, they were good for changing a table **without stopping**. Here, they give you something else as well: **the way back**.

{{sim fourbridge}}

| Delivery | What happens | Can we go back? |
|---|---|---|
| 1 | **Add** the new column. The program writes both, and reads the old one | Yes |
| 2 | Copy the old values. The program reads the new one, and still writes both | Yes |
| 3 | The program uses only the new one | Yes, to 2 |
| 4 | **Remove** the old column | Yes, to 3 |

::: idea First add, then take away
Between two deliveries that follow each other, the old program must always get along with the new database.
:::

Four deliveries for a new name? Yes. And now ask again whether the name is so important. Often, the answer is: in the code, we call it `Name`, and in the database, it may keep its old one.

## A guard for it

Nobody thinks of this on a busy day. So TaskFlow now has a test that reads all migrations. If one of them removes or renames something, it turns red. Whoever does it on purpose has to write it down.

{{code taskflow-ch24/TaskFlow.Tests/Architecture/MigrationRulesTests.cs 13-20}}

::: example Forward instead of back
Sometimes, going back is not possible. An e-mail has been sent, money has been paid, or people have been working with the new version since yesterday, and their data would be lost. Then you repair it and go **forward**: a small change, the same way, eleven minutes. This is another reason why the way has to be short and well practiced.
:::

::: why
Why do we not simply make a copy of the database, and put it back? For a real disaster, this is the last resort, and you need copies in any case. But everything that people have entered since then would be gone. “We have repaired an error, and the last hour of your work has been deleted” is a message that nobody wants to write.
:::

::: mistakes
- **A way back that nobody has ever tried out.**
- **Renaming in one step.**
- **Waiting and hoping:** “Let us look at it for another ten minutes.”
:::

## Quick check

{{ask ch24-8}}

## Explain it yourself

{{tell ch24-8}}
