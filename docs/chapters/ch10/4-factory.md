---
chapter: 10
lesson: 4
needs:
  - "10.2 several ways behind one interface"
  - "8.7 one place puts it together"
---

# Factory: one place that creates

In a restaurant, you say “number 12, please”. You do not know which pan is used, or which cook is there today. The kitchen knows. If the recipe changes, the guests still say “number 12”. Nobody has to tell each guest.

## The problem

Which class is right is decided only while the program runs: by a setting, by a choice of the user, or by the name of a file. If each place that needs a sender has its own `switch` with `new`, then a new kind of sender means searching for all of them.

::: rule Factory
**Factory:** put the decision *which class is created* into one place. All others ask there and get an interface.
:::

{{code 10/Factory/Program.cs 7-16}}

{{output factory}}

Look at the last line of the output. The factory does not guess. An unknown name gives a clear message. If it quietly gave back an e-mail sender, a typing mistake in the settings would stay hidden for weeks.

## The factory hides details

Line 13 creates the SMS sender with a length of 20. No caller has to know that. This is the second use of a factory: creating something *correctly* may need knowledge, and this knowledge has one place.

{{sim kitchen}}

## The family

| | What it is | You know it from |
|---|---|---|
| **Named method** | A method in place of a constructor | `TimeSpan.FromMinutes(5)` |
| **Simple factory** | A method with a `switch`, as above | |
| **Builder** | Creates something in several steps, and `Build()` finishes it | `WebApplication.CreateBuilder(args)` |
| **Container** | Creates all objects and hands them to each other | `builder.Services` (Chapter 13) |

::: example `new` is not forbidden
`new List<string>()` or `new DateOnly(2026, 12, 31)` need no factory. There is no decision, and you will never want to exchange them.

Ask: is there a *choice* here, or a difficult *recipe*? If neither, write `new`.
:::

::: why
Does the factory not break the rule “add, do not edit” from Chapter 8? For a new sender, we must edit its `switch`. Yes, and that is the deal: this one place may know all classes, so that no other has to. Chapter 13 shows how even this last `switch` can go away.
:::

::: mistakes
- **A factory that gives back something “usual” for unknown names.** Say clearly that the name is unknown.
- **A factory for one class.** `new` does the same and is shorter.
- **The caller gets `ISender` and asks for its class.** Then it knows the classes again.
:::

## Quick check

{{ask ch10-4}}

## Explain it yourself

{{tell ch10-4}}
