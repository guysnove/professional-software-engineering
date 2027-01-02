---
chapter: 17
lesson: 4
needs:
  - "17.3 prepare, do, check"
  - "2.7 edges"
---

# At the edge

If you want to know whether a fence is closed, you do not look at the middle of the meadow. You walk along the fence. And at the corners and gates, you look twice. There are a million points on a meadow where you could stand. Almost all of them tell you the same.

## Which cases?

“From 10 pieces on, 10 percent off.” You cannot test all numbers. But you do not have to.

::: rule Groups and edges
1. Form **groups** of inputs that the rule treats in the same way. One case from each group.
2. Test both sides of each **edge**: the last one before it, and the first one after it.
3. Add the **special ones**: nothing, zero, very large, and nonsense.
:::

| Group | Cases |
|---|---|
| Without a discount | 5, and at the edge: 9 |
| With a discount | At the edge: 10, and 20 |
| Special | 0. And −1? |

With 9 and 10, you catch the most frequent mistake of all: `>` in place of `>=`. With 5 and 20, you do not.

{{sim fence}}

## Each edge is a question

Is a coupon that “is valid until Friday” still valid **on** Friday? Is a task that is due today overdue? Often, nobody has ever decided this. The programmer decides it, without noticing, with a `<` or a `<=`.

If you write a test for it, you have to ask. Afterward, the answer stands in the test, for everybody.

## And combinations?

Each rule alone, and then only the combinations in which the rules **touch each other**. Members get 5 percent, a coupon gives 30, and together there are at most 25. This limit exists only if both come together. So it needs a case of its own.

::: example The lock in TaskFlow
“After five wrong passwords, the account is locked for five minutes.” Two edges, four cases:

| Wrong passwords | 4: may sign in | 5: locked |
|---|---|---|
| **Seconds later** | **299: still locked** | **300: may sign in** |

The old test did five tries and then waited five minutes *and one second*. It would have been green even if the lock had ended after one minute, or if three tries had been enough.
:::

::: why
Can the computer not simply try a thousand random numbers? It can, and this is a good idea if you know a rule that holds for **all** inputs: “A discount never makes the price negative.” You did this in Chapter 2, with a slow, simple solution next to the quick one. But random numbers seldom hit the edge exactly. So take both.
:::

::: mistakes
- **Ten cases from the same group.** They cost ten times as much, and tell you the same.
- **Only good inputs.** What happens with `null`, with an empty list, with 1,000,000?
- **Testing the edge on one side only.** 10 gets a discount. But does 9 get one, too?
:::

## Quick check

{{ask ch17-4}}

## Explain it yourself

{{tell ch17-4}}
