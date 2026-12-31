---
chapter: 1
lesson: 8
needs:
  - "1.7 the findings in BrightCart"
---

# A safe plan for repairs

You know what is wrong with BrightCart. The first idea of many developers is now: “Let us throw it away and write it again.” The second idea is to repair everything this afternoon. Both can go wrong, for the same reason: nobody would notice what else has changed.

## Old shortcuts are like a loan

Ward Cunningham, one of the pioneers of agile development, compared unfinished code with borrowed money.

::: rule Technical debt
**Technical debt** is the extra work that you will have later because of a shortcut that you take now. The shortcut is like a loan. The slower and riskier changes are like the interest.
:::

BrightCart copied its shipping rule instead of sharing it. That was quick. Since then, every change of the rule costs more care, and one forgotten place makes the invoice wrong.

Debt is not always bad. “We show the demo on Friday, and we repair the parser next week” can be a sensible decision, if it is written down and somebody really does it. The dangerous debt is the kind that nobody has noticed. Chapter 9 is all about this.

## Write it again, or repair it?

| | Write it again | Repair it step by step |
|---|---|---|
| **What is good** | A clean start | The program keeps working all the time |
| **What is risky** | Rules that nobody wrote down get lost, such as the 20% discount. New code brings new mistakes. | It takes patience, and it needs tests first |
| **When it fits** | The program is small and well understood, or its technology is no longer supported | People depend on the program every day |

BrightCart has only 64 lines, so writing it again would be possible. For most larger programs that people use every day, small steps are the safer choice.

## First, a safety net

How do you change code that has no tests? Michael Feathers describes a way in his book *Working Effectively with Legacy Code*.

::: rule Characterization test
A **characterization test** records what the code does *today*, right or wrong. If a later change makes the code behave differently, the test fails and shows you where.
:::

A usual test says what the code *should* do. This one only says: this is how it is now. So it also keeps the strange results, such as the long subtotal and Fatima’s `Shipping: 0`. That feels wrong, but it is the point. You want to see every change, and then decide whether you meant it.

Here is the pricing part of BrightCart, with the saved results of today’s six orders:

{{code 01/Pinned/Program.cs 1-57}}

Run it. It should report that nothing has changed. Then try two changes, one at a time:

1. In `Price`, change `if (sub > 50) ship = 0;` to `if (sub > 60) ship = 0;`. This is the Friday change. Which order is different now?
2. Select “Undo my changes”. Then change `double sub = 0;` to `decimal sub = 0;`. Now the compiler refuses the program, because C# does not mix `decimal` and `double` in one calculation. So this repair touches several lines, and it deserves a step of its own.

::: example Reading the result of the first change
The program prints that order 1006 changed, from `55, shipping 0` to `59.99, shipping 4.99`.

That is Fatima. She would pay 4.99 more. Did the shop want that? Perhaps. Now it is a decision, and not an accident.
:::

## The plan

A good plan starts with what makes the other steps safe. Next comes what hurts customers today. The rest follows.

1. **Save today’s behavior** in tests, even the strange parts.
2. **Stop losing orders.** Replace the empty `catch` with a clear report, such as “order 1005, line 6: the quantity ‘one’ is not a number”. Go on with the other orders.
3. **Read numbers the same way everywhere,** and refuse forms that you do not expect. Store money as `decimal`, and round to cents in one place.
4. **Check the input.** A quantity below 1 or an unknown customer type should be reported.
5. **Ask the owner of the shop** the open questions. Write each answer down as a test.
6. **Make one shipping rule** and use it for the price and for the text.
7. **Divide `Main`** into three parts: read, work out the price, write. Then you can test the middle part without files.
8. **Replace the homemade CSV reader** with a tested library. It can wait, because it reads today’s file correctly.

After each step the program still works. Each step is small enough for a colleague to review in a short time. And you can stop after any step and still have something better than before.

::: why
Why does step 1 come before the lost orders? The lost orders are worse for customers. But step 1 takes little time, and without it you could not see whether your repair of step 2 changes something else. When orders are being lost in a real shop, do step 1 the same hour. Do not let it become an excuse to wait.
:::

::: mistakes
- **Changing behavior and structure in the same step.** When a test fails, you do not know which of the two caused it.
- **“Correcting” the saved results because they look wrong.** Change them only together with a change that you meant to make.
- **A plan with one big step called “clean up”.** Nobody can review it, and nobody knows when it is finished.
:::

## Quick check

{{ask ch1-8}}

You can write four of these repairs yourself now, in the [practice](practice.md) for this chapter.

## Explain it yourself

{{tell ch1-8}}

## Sources

- Ward Cunningham used the picture of debt in 1992, in “The WyCash Portfolio Management System”. Martin Fowler explains it in [Technical Debt](https://martinfowler.com/bliki/TechnicalDebt.html).
- Michael C. Feathers, *Working Effectively with Legacy Code* (Prentice Hall, 2004).
