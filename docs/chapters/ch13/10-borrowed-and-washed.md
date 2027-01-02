---
chapter: 13
lesson: 10
needs:
  - "13.5 never share a scoped object"
  - "5.1 measure first"
---

# Case study: borrowed and washed

“A scoped object belongs to one request. Never share it.” You have just learned this rule. And then you find a function in Entity Framework, built by the same people, that hands the same database context from one request to the next. On purpose. Did they forget their own rule?

## The pool

Creating a database context costs a little time. Mostly, nobody notices. But if an app answers many thousands of requests in a second, it adds up. For this case, there is `AddDbContextPool`:

1. A request needs a context and **borrows** one from the pool.
2. At the end of the request, it is **washed**: Entity Framework deletes everything that the context has remembered.
3. It goes back into the pool, and the next request gets it.

By default, the pool keeps up to 1,024 of them.

{{sim pool}}

## Why is this not a prisoner?

| | Captive | Pool |
|---|---|---|
| Several requests **at the same time** | Yes | No. Each one has its own during the request |
| The memory of the last one | Stays | Is washed out |
| On purpose | No | Yes, with known rules |

It is the towel of the hotel. The next guest gets the same towel, but it was in the laundry before.

## The small print

Entity Framework can wash only what it **knows**. If you add a field of your own to the context, such as `CurrentUserId`, it stays. The next request would find the name of the last one in it. Then you are back at Ana and Ben.

::: rule Shared things need washing
If you use something again, something must clean it in between, **completely**. And somebody must know what “completely” means.
:::

::: example Should TaskFlow use it?
Its context has no fields of its own, so it would be allowed. But would it help? The pages of TaskFlow take some milliseconds, mostly for queries. Creating the context is a tiny part of it. We have not measured any problem, so we leave it as it is (Chapter 5).
:::

::: why
So are rules there to be broken? This one was not broken but *replaced by a stricter one*. “Never share” is easy to follow. “Share, but wash it, and never add a field” is faster, and you can do more wrong. Experts take such steps when they have measured that they need them, and they write the small print next to it.
:::

::: mistakes
- **Turning it on because it says “performance” somewhere.** Measure before and after.
- **Adding a field years later**, when nobody remembers the pool. Write a comment at the class, and a test with two users.
:::

## Quick check

{{ask ch13-10}}

## Explain it yourself

{{tell ch13-10}}

## Source

- Microsoft Learn, [Advanced performance topics: DbContext pooling](https://learn.microsoft.com/ef/core/performance/advanced-performance-topics).
