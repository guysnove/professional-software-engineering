---
chapter: 15
lesson: 7
needs:
  - "15.3 POST is not safe to repeat"
  - "14.9 one unit"
---

# May I send it again?

You send an important letter and hear nothing. Did it get lost? Or did it arrive, and the *answer* got lost? If you send it again, perhaps two orders arrive. If you do not, perhaps none. From outside, both look exactly the same: silence.

## Silence has two meanings

```text
you   ── create a task ──>   TaskFlow     (created)
you   <──── 201 ──── ✗       the answer gets lost
```

The network failed on the way back. The program knows nothing, so it asks again, and there are two tasks. With tasks, this is annoying. With payments, it is expensive.

## A key for each intention

{{code 15/Retry/Program.cs 8-21}}

{{output retry}}

::: rule Idempotency key
The sender makes up a **key** for each intention and sends it along. If the same key comes again, the server does not do the work again. It gives **the same answer** as the first time.
:::

- The same *intention* gets the same key, no matter how often it is sent.
- A new intention gets a new key, even if the content is the same. You may want to buy two pens.
- The same key with *another* content is a mistake. Say so: 422.

{{sim lostanswer}}

## In TaskFlow

`POST /api/tasks` understands the header `Idempotency-Key` now. The core of it:

{{code taskflow-ch15/TaskFlow/Api/SafeToRepeatAttribute.cs 25-47}}

Three decisions are in there:

1. **Line 27:** from here on, everything is one unit (14.9). If the same request comes twice in the same moment, the second one waits, and then finds the answer.
2. **Line 36:** only successes are kept. Who sent a wrong title may correct it and send it again with the same key.
3. The new task and the kept answer are saved **together**, or not at all.

One test sends the same request four times at once. One task is created, and all four get the same answer.

::: example Who makes up the key?
The sender, *before* the first try. A `Guid` is good: `Idempotency-Key: 7d1f…`. If he made a new one for each try, the key would be useless.
:::

::: why
Can the server not notice by itself that the same thing came twice? It could compare the contents. But two equal orders within a minute may be exactly what somebody wants. Only the sender knows what he *meant*, and the key tells it.
:::

::: mistakes
- **The key only in memory.** After a restart, or on the second server, nobody knows it.
- **Answering “already done” with an error.** The sender wants the number of his task. Give him the same answer.
- **Keeping the keys forever.** Ours are kept for now. It is on the list of debts as D-7.
:::

## Quick check

{{ask ch15-7}}

## Explain it yourself

{{tell ch15-7}}
