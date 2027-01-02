---
chapter: 13
lesson: 9
needs:
  - "13.3 the last recipe wins"
  - "13.2 hand in the clock"
---

# Two days later

A task is due tomorrow. In two days, it should be overdue, and the menu should say so. How do you test this with the real app, the real pages and the real database? You could wait for two days. Or you could change the clock of the computer, and then all other programs would be confused.

## Exchange only one thing

{{code taskflow-ch13/TaskFlow.Tests/Integration/TimeTravelTests.cs 16-21}}

Look at line 18. The app is built with all its real parts. Then one more recipe is added: whoever asks for `TimeProvider` gets our clock. The last recipe wins.

After that, Ana adds a task for November 20, and the page says “No overdue tasks”. And now:

{{code taskflow-ch13/TaskFlow.Tests/Integration/TimeTravelTests.cs 26-30}}

Two days, in a millisecond. The rule, the query, the page: everything real, except for the clock.

{{sim timetravel}}

This works because TaskFlow has never written `DateTime.Now`, from the first book on. Each class asked for the clock.

## The family of stand-ins

Things that take the place of the real ones in a test are called *test doubles*, like the stunt doubles in a movie:

| Name | What it does | In TaskFlow |
|---|---|---|
| **Dummy** | Only fills a place | `NullLogger` |
| **Stub** | Gives a fixed answer | The clock that stands still |
| **Fake** | Really works, but more simply | Tasks in memory |
| **Spy** | Takes notes | The channel that remembers what was sent |
| **Mock** | Is told before what must happen, and checks it | None so far |

Many people say “mock” for all of them. That is fine, as long as you know which one you mean.

::: rule What to replace
Replace what is **yours and reaches outside**: mail, time, the network. Do not replace what you do not own, such as the inside of Entity Framework. Test this with the real thing.
:::

::: example Why not replace the database?
A fake `DbContext` would answer your query in C#. The real one translates it into SQL. Exactly in this translation are the mistakes that you want to find. SQLite in memory is real, and still quick.
:::

::: why
If each part was tested alone, why this test? Because the mistakes may also be *between* the parts: a wrong recipe, a wrong address, a page that shows the wrong number. Chapter 17 is about the small tests, and Chapter 18 about the large ones.
:::

::: mistakes
- **Replacing so much that nothing real is left.** Then you test your stand-ins.
- **Tests with the real clock**, which fail at midnight or in another time zone.
:::

## Quick check

{{ask ch13-9}}

## Explain it yourself

{{tell ch13-9}}
