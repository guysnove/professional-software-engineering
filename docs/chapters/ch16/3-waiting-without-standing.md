---
chapter: 16
lesson: 3
needs:
  - "C# 22 await"
---

# Waiting without standing around

In the first restaurant, the waiter carries the order to the kitchen, and then stands there until the food is ready. Ten waiters, ten tables. In the second one, he hangs up the order and goes on to the next table. When a bell rings, whoever is free brings the food. There, three waiters are enough for the same evening.

## The waiters are threads

A **thread** is a worker in your program. It carries out one line after the other. A server has only a limited number of them, and a web request spends most of its time waiting for the database.

::: rule await
`await` means: “Here, I have to wait. Until then, my thread may do something else.” When the answer is there, the method goes on right after this line.
:::

We measure it: 100 requests, and each one waits for 0.2 seconds.

{{code 16/Threads/Program.cs 4-11}}

{{output threads}}

On our computer with two cores, it took **7.8 seconds** with standing around, and **0.2 seconds** without. The same work, and the same waiting. In the first case, the few threads were all occupied with sleeping, and .NET adds new ones only slowly.

(This program works with real threads, so please run it on your own computer and not in the browser.)

{{sim waiters}}

## What it does not do

- `await` does **not** make the database faster. A single request takes just as long as before.
- It does not help with *calculating*. Whoever calculates needs a thread.
- It starts nothing in parallel. This comes in the next lesson.

::: example From standing to waiting
```csharp
var task = Find(id);                            // blocks
var task = await FindAsync(id, cancel);         // gives the thread back
```

The code looks nearly the same, and is read from top to bottom. This is the beauty of it. Only the word `async` spreads: whoever calls an asynchronous method should be asynchronous too, all the way up.
:::

::: why
Why should you care, if your server has three users? Then you will not notice it. It becomes noticeable on the day on which many come, or on which the database gets slow. Then all threads are standing around, and even the page that needs no database does not answer. This is called *thread pool starvation*. It looks as if everything were broken, and the processor has nothing to do.
:::

::: mistakes
- **`.Result` or `.Wait()`** on a task. The thread stands there again, and in some programs, it waits forever.
- **`Thread.Sleep` in a web application.** Take `await Task.Delay`.
- **`Task.Run` around a call that blocks.** Then another thread stands around, and not this one. Nothing is gained.
:::

## Quick check

{{ask ch16-3}}

## Explain it yourself

{{tell ch16-3}}
