---
chapter: 13
lesson: 1
needs:
  - "8.1 glued together"
  - "8.6 hand it in"
---

# Hidden helpers

A recipe says: “flour, eggs, milk”. You buy them and begin to cook. In step 7 you read: “now put it into the ice cream machine for an hour”. What ice cream machine? It was not in the list. A good recipe says at the top what you need. A good class does the same.

## What is a dependency?

::: rule Dependency
A **dependency** is something that a class needs for its job but does not do itself: another class, the clock, a file, a database, the network.
:::

Nearly each class has some. This is normal. The question is only whether you can **see** them:

{{code 13/Weekend/Program.cs 10-20}}

From outside, `WeldedReminder` looks as if it needed nothing: `new WeldedReminder()`. But it has two hidden helpers:

1. `new RealMail()` in line 13: a real mail server
2. `DateTime.Now` in line 17: the clock of this computer

Now test the rule “not on weekends”. You need a mail server, and you have to wait until Saturday. Nobody writes this test.

{{sim hidden}}

## Where they hide

| You see | The hidden helper |
|---|---|
| `new SmtpMail()` in a method | A mail server |
| `DateTime.Now`, `Guid.NewGuid()`, `Random.Shared` | Time and chance |
| `File.ReadAllText("rates.csv")` | A file on this disk |
| `Settings.Instance` | A global variable |
| `Environment.GetEnvironmentVariable(...)` | The settings of this computer |

::: example Not each `new` is bad
`new List<string>()`, `new Money(5)`, `new TaskItem()` create **values and things**. They do nothing by themselves, and a test has no reason to exchange them.

What matters are **helpers that reach outside** or make a decision.
:::

::: why
Why is a hidden helper worse than a visible one? Both do the same work. But you notice the hidden one only when it hurts: in a test that fails on Sunday, or on a server without this file. A visible one is in the constructor, and the compiler asks for it.
:::

::: mistakes
- **Hiding them to make the constructor shorter.** The class needs the same things as before, but now it is a secret.
- **A test that says “do not run on weekends”.** Repair the class, and not the calendar.
:::

## Quick check

{{ask ch13-1}}

## Explain it yourself

{{tell ch13-1}}
