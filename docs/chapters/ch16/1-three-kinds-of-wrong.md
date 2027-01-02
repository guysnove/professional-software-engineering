---
chapter: 16
lesson: 1
needs:
  - "15.3 whose mistake is it?"
  - "15.9 trying again politely"
---

# Three kinds of wrong

Your phone does not connect. Have you typed the wrong number? Is the network down for a moment? Or did you drop the phone into the sink? In each case, “it does not work”. But in the first one you check the number, in the second one you wait a minute, and in the third one, calling again will not help.

## First ask what kind it is

::: rule Three kinds
- **Bad input:** expected. Say what is wrong, and go on.
- **A fault that may pass:** the network, the disk, another service. Wait, and try again a few times.
- **A bug:** our own code is wrong. Do not hide it. Let it crash, write it down, and repair the code.
:::

All three appear in this program, which reads orders from a file:

{{code 16/Importer/Program.cs 1-32}}

{{output importer}}

Look at what it does **not** do:

- No exception for bad input. That a line is wrong is nothing unusual here. A simple `if` is enough.
- It catches only `IOException`, and only as long as there are tries left. This is what `when` is for.
- It does not catch a `NullReferenceException`. That would be our own mistake.

{{sim whatkind}}

::: example Is it worth trying again?
| Yes, after a pause | No |
|---|---|
| No answer, connection lost | 400: the request is wrong |
| 429: too many requests | 401, 403: you may not |
| 502, 503, 504: overloaded or restarting | 404: does not exist |
| The database is busy at the moment | A rule in the database was broken |

And even on the left: only if it is **safe** to do it twice (15.7).
:::

::: why
Why should a program crash on a bug? Because after a bug, you no longer know what is true. Perhaps a total is wrong, or half an order is missing. If you go on, you save wrong data, and notice it weeks later. A crash is unpleasant today. Wrong data is expensive for a long time. “Crash” does not mean that the whole server goes down: on the web, only this one request ends, with a 500.
:::

::: mistakes
- **Trying everything three times.** A wrong title stays wrong, and now it takes three times as long.
- **Treating a bug like bad weather:** “That happens sometimes.” Why does it happen?
- **Exceptions for the ordinary.** They are slow, and they hide what you meant. Use `TryParse`.
:::

## Quick check

{{ask ch16-1}}

## Explain it yourself

{{tell ch16-1}}
