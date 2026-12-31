---
chapter: 5
lesson: 11
needs:
  - "5.5 hidden loops"
---

# Case study: six minutes of waiting

Players of a famous online game, GTA Online, had complained for years: it took minutes to load. In early 2021, one of them had enough. He had no access to the source code of the game. He found the cause anyway, and it was a loop inside a loop. Twice.

## What he saw

The programmer calls himself t0st. On his computer, the game needed about six minutes to load. He looked at what the computer was doing during this time. For about four minutes, one part of the processor was completely busy, and the disk and the network had almost nothing to do.

So the game was not waiting for data. It was *calculating*. He used a **profiler**, a tool that shows in which method a running program spends its time.

## The first loop: measuring the text

The game reads a text file of about 10 megabytes. It lists some 63,000 things that players can buy in the game.

To read one small value, the program called a ready-made function. And that function first measured the length of the whole text that was left, by walking to its end. For *each* value.

::: idea A hidden loop
Reading one value looks like one step. It was a walk through millions of characters, and it happened again and again.
:::

## The second loop: is it there already?

Each thing was then stored in a list, but only if it was not in the list yet. To find that out, the program compared it with all things in the list, one after the other. For 63,000 things, that is about 63,000 × 63,000 ÷ 2, so about **two billion** comparisons.

You know this program. It is the import from the first lesson.

{{sim shop}}

## The repair

t0st changed two things for his own test. The length of the text is measured once and then remembered. And the search for repeats was left out, because the file has no repeats. (In a real repair, he suggested, a hash table would do.)

Loading now took about 1 minute and 50 seconds. That is about 70 percent less.

The company behind the game, Rockstar Games, checked his work and confirmed it. In March 2021 it published an official update and paid him 10,000 dollars.

::: example How large was the gain for everybody?
Suppose one million players load the game once a day, and each saves 4 minutes. That is 4 million minutes a day. A year has about 526,000 minutes. So people save more than **7 years** of waiting each day.
:::

::: why
How could this stay hidden for years? Perhaps the file was small when the game started, and the two loops were quick. We cannot know this from outside. But it is the usual story of quadratic code: it passes all tests, and it gets a little worse with each new item.
:::

## What to learn from it

1. **Look before you guess.** The profiler showed the place. Guessing would have pointed at the network.
2. **Know what your library calls cost.** The first loop was inside a ready-made function.
3. **Test with the size of tomorrow.** A list grows as long as a product lives.

::: mistakes
- **“It has always been slow.”** That is no explanation, and here it was wrong for years.
- **Improving the part that you know best.** Improve the part that takes the time.
- **Stopping after the first find.** There were two causes, and each repair alone helped only in part.
:::

## Quick check

{{ask ch5-11}}

## Explain it yourself

{{tell ch5-11}}

## Sources

- t0st, [How I cut GTA Online loading times by 70%](https://nee.lv/2021/02/28/How-I-cut-GTA-Online-loading-times-by-70/), February 28, 2021.
- PC Gamer, [Rockstar thanks GTA Online player who fixed poor load times](https://www.pcgamer.com/rockstar-thanks-gta-online-player-who-fixed-poor-load-times-official-update-coming), March 2021.
