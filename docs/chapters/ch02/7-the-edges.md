---
chapter: 2
lesson: 7
needs:
  - "2.2 the input that an algorithm allows"
  - "1.7 the open question about BrightCart’s discounts"
---

# The edges

Programs rarely fail for the order of $50 on an ordinary Tuesday. They fail for the order of exactly $100, for the empty basket, and for the coupon with a space at the end. These values sit at the edge of what is allowed, and that is where you should look.

## Six places to look

::: rule Edge case
An **edge case** is an input at the edge of what is allowed, or just outside it.
:::

| Where to look | Examples |
|---|---|
| **Nothing** | An empty list, an empty text, `null`, zero |
| **Just one** | A list with one customer |
| **At the limit** | Exactly 100, and the values right before and after it |
| **All the same** | Two tasks with the same date |
| **Strange or missing** | A price with a comma, a coupon with spaces |
| **Very many** | A million orders, the largest number that fits |

Do not only ask “does it crash?”. Ask “what *should* happen?”. Often nobody has decided that yet.

## BrightCart’s discounts

In Chapter 1, a VIP customer got 20% off, and nobody knew whether that was right. Now the owner has answered. (The shop and its rules are invented, but real answers look like this.)

- VIP customers get 10%.
- Orders of 100.00 or more get 5%.
- The coupon `WELCOME10` gives 10%.
- Discounts are **not** added. The customer gets the largest one.
- The discount is rounded to cents. Half a cent goes up.

So the 20% was a defect after all. Here are the rules in C#:

{{code 02/Discount/Program.cs 1-20}}

`Math.Max` in lines 8 to 11 keeps the largest rate so far. If it were a plus sign, the discounts would be added again. That single word holds the owner’s decision.

Line 19 says how to round. Without the last part, .NET rounds half a cent to the nearest *even* cent. So 0.005 would become 0.00, and the owner’s rule says 0.01. (This way of rounding is often called *banker’s rounding*. It is not wrong. It is another rule.)

## Test the edges

{{code 02/Discount/Program.cs 22-28}}

{{output discount}}

Each test stands for one decision. Now find out why the edges matter so much. Below are five programs, and each one has one mistake.

{{sim catchers}}

::: why
Why do ordinary values find so little? Look at the program that says “more than 100” instead of “100 or more”. For 50 and for 1,000 it gives the right answer. For exactly one amount in the world, 100.00, it is wrong. If you do not test this amount, you will not see the mistake. A customer will.
:::

::: example Which values for the rule “3 to 80 characters”?
A title in TaskFlow must have 3 to 80 characters. Four values test the two limits: 2 (too short), 3 (just long enough), 80 (just short enough) and 81 (too long).

Then add “nothing”: an empty title, and a title that has only spaces.
:::

::: mistakes
- **Testing only in the middle.** 50, 60 and 70 all test the same thing.
- **Testing “about 100”.** 101 does not find the mistake. Exactly 100 does.
- **Letting the program decide.** If nobody has said what an empty basket gives, ask. Do not take whatever comes out.
:::

## Quick check

{{ask ch2-7}}

The owner has a new rule for very large orders. You can add it in the [practice](practice.md#programs), and write the tests first.

## Explain it yourself

{{tell ch2-7}}
