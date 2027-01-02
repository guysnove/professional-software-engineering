---
chapter: 9
lesson: 2
needs:
  - "7.7 characterization tests"
  - "2.7 tests at the edges"
---

# First build the net

People who work on the outside of tall buildings do not begin with the windows. They begin with the net and the ropes. It costs time, and from the street it looks as if nothing happens. Then they work quickly, because a slip is not a disaster. For old code, the net is a record of what it does today.

## The code that nobody touches

{{code 09/Legacy/Program.cs 6-84}}

{{output legacy}}

One method, 79 lines, six parameters. It has a base price for each country, a surcharge for heavy parcels, a discount for members, coupons, and a fee for many items. Each number is a rule of the business, and none has a name.

## Ask the code, not your memory

What does a member pay for 25 kg to Brazil? We guessed 91.38. Then we asked the code: **99.88**. We had forgotten the surcharge for heavy parcels.

::: idea Your guess is not the truth
For old code, a test records what the code **does**. Write your guess, run it, and take the real value. The difference shows you what you had not understood.
:::

We also found two strange things:

- The coupon `HALF` halves the price. The coupon `half` does nothing.
- A parcel with a weight of **minus** 1 kg is accepted. It costs 3.80.

Are these mistakes? Perhaps. But a customer may rely on them, and it is not our decision. We write them down as questions, and keep them exactly as they are.

## Thousands of answers

A few examples cannot cover so many `if`. So we let the computer write the tests.

::: rule Golden master
A **golden master** is a record of all answers that the old code gives for a large, fixed set of inputs. Each new version must give exactly the same answers.
:::

8 countries, 12 weights, express or not, member or not, 6 coupons, 5 numbers of items: 8 × 12 × 2 × 2 × 6 × 5 = **11,520** questions. The weights are not chosen by chance: 19.99, 20 and 20.01 lie at the edge of the rule for heavy parcels.

{{sim net}}

::: example What must not be in the record
Suppose each answer also contained the present time. Then the comparison would fail each time, and after two days nobody would look at it any more.

A golden master may contain only what follows from the input. Leave out times, random numbers and new ids, or set them to fixed values.
:::

## And if you cannot test it?

Our method is easy: input in, text out. But often old code opens a database or reads the clock in the middle. You need a test in order to change it safely, and you must change it in order to test it.

The way out is a very small change that you can make safely by hand: hand the date in as a parameter, or put the troublesome call into a method of its own that a test can replace. Michael Feathers calls such a place a **seam**. His book *Working Effectively with Legacy Code* is full of them.

::: why
Do we keep the golden master forever? Usually not. It guards the clean-up. When the behavior changes on purpose, you look at the differences and record it anew, or you replace it by small tests with good names. These explain *why* something is right. The golden master only says that something is different.
:::

::: mistakes
- **Writing what the code should do.** For the net, you need what it does.
- **Only round numbers as input.** Mistakes hide at the edges.
- **Repairing the strange things on the way.** Write them down.
:::

## Quick check

{{ask ch9-2}}

## Explain it yourself

{{tell ch9-2}}
