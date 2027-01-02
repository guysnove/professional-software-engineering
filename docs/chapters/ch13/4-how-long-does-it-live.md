---
chapter: 13
lesson: 4
needs:
  - "13.3 a container creates objects"
---

# How long does it live?

In a hotel, there are three kinds of things. The paper cup: each guest gets a new one each time, and throws it away. The towel: you have the same one during your stay, and the next guest gets a fresh one. The elevator: there is one, and all guests use it, as long as the hotel stands. Nobody mixes these up with towels. In programs, it happens.

## Three lifetimes

::: rule Lifetimes
**Transient:** a new object each time somebody asks. **Scoped:** one object for each *scope*. In a web application, this is one request. **Singleton:** one object for all, as long as the program runs.
:::

Let us give each object a number when it is created. Two requests come in, and in each of them, two classes ask for the same three things:

{{code 13/Lifetimes/Program.cs 1-9}}

{{output lifetimes}}

- **Transient:** #1, #4, #5, #7. New each time, even inside the same request.
- **Scoped:** #2 for the whole first request, #6 for the whole second one.
- **Singleton:** #3, everywhere.

{{sim lives}}

## Which one shall I take?

| Lifetime | For | In TaskFlow |
|---|---|---|
| **Scoped** | All that belongs to *one* request | The database context, and everything that uses it. Who is signed in |
| **Singleton** | Helpers that remember nothing about anybody, or that are meant to be shared | The clock, the e-mail sender, the settings |
| **Transient** | Small helpers without a memory | None so far |

Nearly everything in TaskFlow is scoped. This is common for programs around a database.

::: example Why the database context is scoped
It remembers which tasks it has loaded, and what has changed. If each class in a request had its own, they would not see the changes of the others. If all requests shared one, it would be used by several at the same time, which it cannot do. One for each request is right.
:::

::: why
What happens at the end of a request? The scope is closed, and with it all the objects that hold something open, such as the connection to the database. You do not have to do it. But it means: never keep a scoped object after its request. It is like a towel from a hotel that you have left.
:::

::: mistakes
- **Everything as a singleton, “because it is faster”.** Creating an object costs very little. Sharing one that remembers something costs a lot.
- **Two registrations for one class.** Then there are two objects in each request, although both are “scoped”. TaskFlow had this mistake. See lesson 8.
:::

## Quick check

{{ask ch13-4}}

## Explain it yourself

{{tell ch13-4}}
