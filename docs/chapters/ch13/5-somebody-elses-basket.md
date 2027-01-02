---
chapter: 13
lesson: 5
needs:
  - "13.4 scoped and singleton"
---

# Somebody else’s basket

Ana puts a book into her basket. A minute later, at the other end of the city, Ben puts in a lamp. He looks into his basket and sees a lamp and a book. He did not order a book. He sends an e-mail to the shop. There, nobody finds a mistake: no crash, no message, nothing in the log.

## One wrong word

A basket belongs to one visitor, so it is *scoped*. The checkout holds the basket. Somebody has registered the checkout as a *singleton*. What happens?

{{code 13/Basket/Program.cs 1-22}}

{{output basket}}

The checkout is created once, for the first visitor. It gets Ana’s basket, and it **keeps** it. All who come later use the same checkout, with Ana’s basket.

::: rule Captive dependency
An object may hold only things that live **at least as long as itself**. If a singleton holds a scoped object, it takes it prisoner. This is called a **captive dependency**.
:::

| Who holds | transient | scoped | singleton |
|---|---|---|---|
| **transient or scoped** | fine | fine | fine |
| **singleton** | careful: it now lives forever, too | **never** | fine |

{{sim captive}}

With a basket, it is embarrassing. With patient files, it is a disaster. With a database context, strange errors come on top: “A second operation was started on this context instance before a previous operation completed.” If you ever read this sentence, look for a captive first.

## The machine can find it

The container knows all lifetimes and all constructors. So it can check at the start:

```text
Cannot consume scoped service 'Basket' from singleton 'Checkout'.
```

In ASP.NET Core, this check is called `ValidateScopes`. There is one catch: it is switched on **only in development**. In production, the program starts with the mistake inside. Lesson 8 closes this gap in TaskFlow.

::: example A singleton that really needs the database
TaskFlow’s job for the reminders runs as long as the app, so it is a singleton. It needs the database once an hour. The solution: it does not hold a context. It holds a *factory for scopes*, and for each run it opens a scope, works, and closes it. Like a guest who takes a fresh towel for each visit.
:::

::: why
Why does nobody notice it while testing? Because you test with *one* user. Then the prisoner is the right one. You need two visitors to see it, and in the best case a machine that checks it without any visitors.
:::

::: mistakes
- **Turning the check off, because it complains.** It is right.
- **Making the basket a singleton as well.** Then the message is gone, and all visitors share one basket for sure.
:::

## Quick check

{{ask ch13-5}}

## Explain it yourself

{{tell ch13-5}}
