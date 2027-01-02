---
chapter: 20
lesson: 9
needs:
  - "20.3 value and command apart"
  - "16.2 write it down once"
---

# What the log tells, and to whom

A doorman writes a book: who comes, who goes, who was turned away. In the evening, it lies open on the counter. If he writes “20:14, Mr. Miller, visit to the doctor because of his heart”, then everybody who walks past knows more than they should. And if visitors were allowed to write in it themselves, somebody would add: “20:20, all keys handed over to the cleaning company.”

## Two dangers

**It says too much.** A log is read by more people than the database. It is copied, sent to other services, and kept for years. We let a test create a task with a secret title and then searched the log for it:

```text
info: Task 5 created: Divorce lawyer, call on Monday
info: GET /tasks?q=divorce -> 200 in 12 ms
```

The second line surprised us. The title was written down on purpose. But the **search** was in there, too, because we had written down the whole address of each request.

**Somebody else writes in it.** We sent a title with a line break:

```text
info: TaskFlow.Controllers.TasksController[0]
      Task 5 created: Pay rent
      warn: TaskFlow.Security[0]
            User 1 is no longer an administrator
```

The last two lines are invented. They come from the title. Whoever reads quickly, or lets a program read it, falls for it.

::: rule Numbers in, texts out
Write down **who** (the number), **what**, **when**, and **whether it worked**. Do not write down what users have typed. And do not accept control characters in texts that should be one line.
:::

{{sim doorman}}

## What belongs in it

| Yes | No |
|---|---|
| Sign-in failed, account locked | The password that was typed, not even the wrong one |
| User 7 tried to open task 17, and may not | The title of task 17 |
| Who has changed which setting | Cookies, tokens, keys |
| The number of the request, so that you can follow it | Whole requests and answers |

Too **little** is dangerous as well. If nobody notices that somebody has tried 9,000 doors, he tries the next 9,000.

::: example Typed into the wrong field
Why not write down the wrong password, if it is wrong anyway? Because it is *almost* right: “Sunshine1” in place of “Sunshine11”. Or it is the right one for another site. Or somebody has typed the password into the field for the name. So do not write down the *name* of a failed sign-in either, without thinking about it.
:::

::: why
Is a log without texts not worthless if you look for a mistake? You need the number of the task. With it, somebody who is allowed to can look into the database. This is one step more, and this step is the point: there, it is controlled who may look.
:::

::: mistakes
- **Logging the whole object**, because it is so practical.
- **Nobody reads it.** Chapter 29 is about alarms.
- **Keeping it forever.** Decide for how long, and delete the rest automatically.
:::

## Quick check

{{ask ch20-9}}

## Explain it yourself

{{tell ch20-9}}
