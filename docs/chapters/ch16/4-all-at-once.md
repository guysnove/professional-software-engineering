---
chapter: 16
lesson: 4
needs:
  - "16.3 await"
---

# One after the other, or all at once?

Breakfast: coffee, eggs, toast. Nobody makes the coffee, waits until it is ready, and only then turns on the toaster. You start all three, and they finish when they finish. But you would not butter the toast before it is ready. Some things can go side by side, and some need the one before.

## Start first, and wait later

{{code 16/Breakfast/Program.cs 3-15}}

{{output breakfast}}

The difference is *where* `await` stands. At the top, we wait after each start. Below, all three are started first, and `Task.WhenAll` waits for all of them.

::: rule Side by side
If the steps do **not** need each other, start them all, and wait for them together. If one needs the result of the other, wait in between.
:::

{{sim kitchen16}}

## When not?

| Situation | Why not |
|---|---|
| The second step needs the result of the first one | Then there is nothing to start yet |
| Two queries on the same `DbContext` | It can do only one at a time, and throws an exception |
| 1,000 calls to another service | It answers 429, or falls over (15.9) |

For the last case, there is a way in between: a few at a time.

```csharp
await Parallel.ForEachAsync(addresses,
    new ParallelOptions { MaxDegreeOfParallelism = 5 },
    async (address, cancel) => await CheckAsync(address, cancel));
```

::: example A start page
It needs the weather (0.4 s), the news (0.3 s) and the calendar (0.5 s) from three services. One after the other: 1.2 seconds. Side by side: 0.5 seconds, as long as the slowest one. For the user, this is the difference between “a moment” and “at once”.
:::

::: why
Are “asynchronous” and “at the same time” not the same? No. Asynchronous means: *I do not stand around while I wait.* It may still be one after the other, as at the top of our program. At the same time means: several things are on their way. The kitchen with one cook can do this too, as long as the devices do the work.
:::

::: mistakes
- **`await` in a loop** where the rounds do not need each other. It is easy to write, and adds up.
- **Everything at once, without a limit.** The other side is a computer too.
- **Counting on an order.** Whoever is started first is not necessarily ready first. But `WhenAll` gives the *results* in the order of the tasks.
:::

## Quick check

{{ask ch16-4}}

## Explain it yourself

{{tell ch16-4}}
