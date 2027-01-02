---
chapter: 13
lesson: 7
needs:
  - "8.2 one reason to change"
  - "13.2 helpers in the constructor"
---

# Too many helpers

A man comes to your door to repair the washing machine. With him come an electrician, a painter, two drivers, a cook and somebody who takes photographs. You would ask: what exactly is he going to do here? With classes, you can ask the same question, because the constructor shows who comes along.

## The constructor tells you

```csharp
public OrderService(IOrders orders, IStock stock, IPrices prices, IPayments payments,
                    IMail mail, IPdf pdf, IStatistics statistics, IClock clock, ILogger log)
```

Nine helpers. Before you read a single line, you know: this class has several jobs.

::: rule A service with one job
A good service can be described in one sentence without “and”. It asks for few helpers, mostly not more than four or five. Its methods say what the caller wants, and its answers say honestly what happened.
:::

Hiding the helpers would have hidden this sign, too.

## Ways out

| Way | When |
|---|---|
| **Divide** the class | It has two jobs |
| **Announce** something (10.3) | Mail, statistics and PDF are only *reactions* to an order |
| **Bundle** steps into a service of its own | Three helpers are always used together for one step |
| ~~One parameter `Helpers` with all nine~~ | Never. This is only a curtain |

{{sim crowd}}

::: example TaskFlow, honestly
| Class | Helpers | Opinion |
|---|---|---|
| `CompleteTask` | 3 | One job |
| `Notifier` | 4 | One job |
| `AccountService` | 4 | One job, and a few small questions. Keep an eye on it |
| `TasksController` | 6 | List, details, adding, editing, completing, deleting. **Too many jobs** |

The last one is on the list of debts now, as D-6. We will divide it when the next page is added, and not just for the number.
:::

## Good answers

`void Save()` says nothing. Did it work? Was it refused? Did somebody else save before? Look at `AddDependencyResult` in TaskFlow: `Added`, `NotFound` or `Refused`, with a reason. The caller can show the right page, and nothing is swallowed.

::: why
Is four or five a law? No. It is a moment to stop and think. A class with six helpers can be fine, and one with three can do nonsense. But the question “why do you need all of these?” is worth a minute, each time.
:::

::: mistakes
- **Dividing by the number**, and not by the job: `OrderService1` and `OrderService2`.
- **A base class that carries the helpers** for all its children. Then each child has them, needed or not.
- **Names like `Manager`, `Helper`, `Processor`.** They fit everything, and this is the problem.
:::

## Quick check

{{ask ch13-7}}

## Explain it yourself

{{tell ch13-7}}
