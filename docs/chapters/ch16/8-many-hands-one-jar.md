---
chapter: 16
lesson: 8
needs:
  - "14.6 the lost update"
  - "13.4 singleton"
---

# Many hands, one jar

On the kitchen table, there is a jar with 100 coins and a note: “100”. Everybody who takes a coin corrects the note. At noon, a hundred children come at the same moment. All of them read “100”, all take a coin, and all write “99”. The jar is empty. The note says 99.

## The race, this time in memory

You know this from the database (14.6). It also happens inside one program, with a simple variable:

{{code 16/Tickets/Program.cs 13-22}}

{{output tickets}}

Each line is right. But during the `await`, the others come and read the same old number.

::: rule Race condition
If several look at a value, wait, and then write, the result depends on who comes when. Protect it, or make sure that nothing is shared.
:::

{{sim jar}}

## Two repairs

**One at a time.** A door that lets one in:

{{code 16/Tickets/Program.cs 24-39}}

It is correct, and slower: all wait for each other. (`lock` is the same for code without `await`.)

**One step.** If there is no waiting between looking and writing, take a tool that does both at once:

{{code 16/Tickets/Program.cs 41-50}}

## What to try first

1. **Do not share.** Each request has its own objects (13.4).
2. **Do not change.** A `record` that nobody changes can be read by all.
3. **One step:** `Interlocked`, or a `ConcurrentDictionary` for a list that all use.
4. **A door,** and behind it as little as possible.
5. **Let somebody else do it:** the database, or a single worker (next lesson).

::: example A static list
```csharp
private static readonly Dictionary<int, string> _names = [];      // all requests write into it
```

With two visitors, it works. With two hundred at the same time, the dictionary gets damaged, and throws strange exceptions, or runs in circles. `ConcurrentDictionary` is made for this. Or ask whether it has to be static at all.
:::

::: why
Why did the tests not find it? Because a test usually comes alone. Races need bad timing. So *make* it bad: start a hundred at once, and put a pause exactly between looking and writing, as our program does. A test that fails each time is worth more than one that fails once a month.
:::

::: mistakes
- **“It is only for a microsecond.”** With a million requests a day, this microsecond comes.
- **Forgetting `Release` after an exception.** The door stays closed, and all wait forever. So: `finally`.
- **A door in memory for data in the database.** With two servers, there are two doors. Protect it in the database (14.9).
:::

## Quick check

{{ask ch16-8}}

## Explain it yourself

{{tell ch16-8}}
