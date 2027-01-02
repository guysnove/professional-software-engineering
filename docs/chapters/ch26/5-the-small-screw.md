---
chapter: 26
lesson: 5
needs:
  - "26.3 the narrowest place"
  - "5.8 measuring without fooling yourself"
---

# The small screw

Somebody saws off his toothbrush to save weight in his backpack. Six grams less! In the same backpack, there are three liters of water, although there is a spring every two hours on the way.

## Measuring a tiny piece

Sometimes, you want to know which of two ways is faster: this loop or that one. A stopwatch is not good enough for this. The piece takes a millionth of a second, and in between, the computer also does a thousand other things. For .NET, there is a tool that does it properly: *BenchmarkDotNet*. It warms up, repeats the piece many thousands of times, throws away outliers, and also says how much memory was used.

Joining 1,000 titles into one text, measured on our computer, 2,000 times each:

| Way | Time for one |
|---|---|
| `text += title` in a loop | 5.6 milliseconds |
| `StringBuilder` | 0.04 milliseconds |
| `string.Join` | 0.02 milliseconds |

More than a hundred times faster! The reason is a hidden loop, as in Chapter 5: the first way copies the whole text again each time.

## And how much does it bring?

::: rule First ask what it is a part of
Making something 100 times faster helps only as much as it took **before**. If it was 1 of 70 milliseconds, you save 1.
:::

{{sim toothbrush}}

If a page takes 70 milliseconds, and such a loop takes 1 of them, then you get from 70 to 69. Nobody will notice. Another place that takes 50 milliseconds, and that you make only twice as fast, brings 25.

::: example When the small screw matters
There are programs in which one small piece runs millions of times: in a game for each pixel, in a tool that reads huge files. There, a few millionths of a second decide everything, and such measurements are worth every hour. In a typical web application with a database, it is almost always something else. And if you write `string.Join` from the beginning, because it is also easier to read, then you do not need any measurement at all.
:::

::: why
Why do so many people like to talk about such small things? They are easy to understand, easy to measure, and you get a beautiful number: “100 times!” The large things are unpleasant: “We load too much.” For this, you have to understand a whole page, and change several files. But that is where the water is.
:::

::: mistakes
- **Making the code harder to read** for a millionth of a second.
- **Measuring without `-c Release`.** Then you compare two things that nobody will ever use.
- **Believing a comparison from the Internet.** With another version of .NET, it may be the other way around.
:::

## Quick check

{{ask ch26-5}}

## Explain it yourself

{{tell ch26-5}}
