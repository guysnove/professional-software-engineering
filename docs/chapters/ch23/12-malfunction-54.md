---
chapter: 23
lesson: 12
needs:
  - "23.9 what happened"
  - "16.1 three kinds of errors"
---

# Case study: Malfunction 54

This is a serious story. Between June 1985 and January 1987, the *Therac-25*, a machine for treating cancer with radiation, gave six people far too much radiation. Several of them died. The machine was controlled by software, and in the software, there were errors. Nancy Leveson and Clark Turner investigated everything in detail. Here, we look at one part of it: **what the machine said**.

## What the machine showed

In a hospital in Texas, in March 1986, the operator started a treatment. The machine stopped, and showed:

```text
MALFUNCTION 54
TREATMENT PAUSE
```

What does 54 mean? It was not explained in the manual. On a sheet at the machine, it said: “dose input 2”. This did not help anybody, either. And “pause” was the word for something harmless. For something serious, the machine would have stopped completely.

Such pauses came often, and had meant nothing. You pressed `P` for *proceed*, and it went on. So that is what she did.

In reality, the patient had already received a huge overdose. The message meant: the dose that was given was either too high **or** too low.

{{sim malfunction}}

## What this has to do with us

::: rule A message is a document
It says **what has happened**, **how serious** it is, and **what you should do now**. In the words of the person who is standing in front of it.
:::

1. **A number alone says nothing.** Whoever knew what 54 means was sitting in another country.
2. **Whoever shouts “wolf” all the time is no longer heard.** If 20 warnings a day are harmless, people click away the twenty-first, too. They are not careless. The machine has **taught** them to do so. This is why there is not a single warning left in the build of TaskFlow (7.9).
3. **Reports from users are facts.** When the hospitals reported the first injuries, the manufacturer answered that the machine could not have been the cause. For months, the same thing could happen again elsewhere.

The errors in the code were real, and would have had to be found. Two things happened at the same time, and the program had not expected it (16.8). In addition, older machines had had a mechanical lock. The new one relied on the software alone. Almost always, several nets must tear (20.11).

::: example Your worst message
Look through your program for the word “error”. Find the message that says the least: “An error has occurred.” “Invalid input.” Then imagine who is sitting in front of it. Write three short sentences: what has happened, whether anything has been lost, and what to do now. This is an hour of work for which somebody will be grateful to you, without ever knowing it.
:::

::: why
Should we tell stories like this one in a book for beginners? We think so, with care. Nobody there was evil, and nobody was stupid. One person had written the program alone, over years, and it had been running well. Everybody trusted it. Most programs cannot hurt anybody. But you never know where your code will be used in ten years. What you can do is small and ordinary: say clearly what is wrong, and believe people who tell you that something is.
:::

::: mistakes
- **Codes without an explanation.** A code *in addition* is useful, for searching.
- **Marking everything as urgent.** Then nothing is.
- **“That is impossible.”** An answer that should make you suspicious of yourself.
:::

## Quick check

{{ask ch23-12}}

## Explain it yourself

{{tell ch23-12}}

## Source

- Nancy G. Leveson, Clark S. Turner, [An Investigation of the Therac-25 Accidents](https://web.mit.edu/6.033/2004/wwwdocs/papers/Therac_1.html), IEEE Computer, July 1993.
