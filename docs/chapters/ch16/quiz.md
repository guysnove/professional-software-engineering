---
chapter: 16
---

# Quiz and summary for chapter 16

## What to remember

- **Bad input:** say it. **A fault that may pass:** try again. **A bug:** let it crash, and repair it.
- Catch only where you can do something **useful**, and log it **once**.
- `await` gives the thread back while you wait.
- Steps that do not need each other can run **side by side**, with a limit.
- **Each task has an owner.** Otherwise, its exception is lost.
- Hand the **token** down to the very bottom.
- A time limit ends the **work**, and not only the waiting.
- Looking, waiting, writing: this is a **race**. Protect it, or do not share.
- Slow work goes into a **queue** with one worker.
- In tests, wait for the **event**, and not for the clock.

## Quiz

{{quiz}}

## What comes next

We have written many tests by now, and some were easy, and others took a lot of effort. Why? Chapter 17 is about small tests that say exactly what is wrong, and about code that lets itself be tested.
