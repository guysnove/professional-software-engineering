---
chapter: 9
lesson: 7
needs:
  - "9.2 a golden master finds each difference"
  - "1.7 money is a `decimal`"
---

# One cent

One smell was left. The prices are calculated with `double`, and Chapter 1 said that money should be a `decimal`. So we change the type. This is only a technical detail, isn’t it? Better code, the same prices. We were quite sure. Then we asked the golden master.

## The answer

{{output compare}}

128 of the 11,520 prices are different. The first one: a parcel to the USA costs 32.68 now, and not 32.67. One cent.

{{code 09/Cent/Program.cs 1-4}}

{{output cent}}

A `double` cannot store most decimal fractions exactly. Here it is a tiny bit *below* 32.675, so it is rounded down. The `decimal` is exactly in the middle.

::: rule Rounding to even
If a value lies exactly in the middle, `Math.Round` in .NET goes to the **even** digit: 32.675 becomes 32.68, and 32.665 becomes 32.66.
:::

{{sim cent}}

## So is it wrong to change it?

No. `decimal` is right for money. But it is **not a refactoring**, because the result changes. A customer can see it. The accounting may compare it with a bill from last month. Another program may check it.

So it gets a step of its own:

1. Somebody who is responsible for the prices decides it.
2. The change is made alone, with a test for this case.
3. The golden master is recorded anew, on purpose.
4. The history says: “Prices are calculated with decimal. 128 of 11,520 examples change by one cent.”

::: idea Silent improvements are the problem
An improvement is welcome. An improvement that nobody knows about is a mistake waiting to be found.
:::

::: example Other “harmless” changes that are none
- Another order when you add up `double` values
- `ToString()` in place of `ToString("0.00")`
- A sort that is not stable (4.8) in place of one that is
- Another message for the same error, if a program reads it
:::

::: why
Is it worth so much trouble for one cent? Think of a company that sends a million parcels a month. And think of the telephone: “Why does my bill say 32.68 when the shop said 32.67?” Each such call costs more than the cent. What costs most is that nobody can answer the question.
:::

::: mistakes
- **“It is only a type.”** Types carry behavior: rounding, limits, order.
- **Correcting the golden master without looking**, because “it is surely fine”. Read the differences.
- **Leaving it as `double` forever, out of fear.** Decide it, and do it properly.
:::

## Quick check

{{ask ch9-7}}

## Explain it yourself

{{tell ch9-7}}
