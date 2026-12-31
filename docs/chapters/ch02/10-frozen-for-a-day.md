---
chapter: 2
lesson: 10
needs:
  - "2.2 an algorithm must come to an end"
  - "2.7 values at the limit"
---

# Case study: frozen for one day

On December 31, 2008, owners of Microsoft’s music player Zune woke up to a dead device. The 30-gigabyte model froze while it was starting. The advice from Microsoft was unusual: let the battery run empty, and wait until noon (Greenwich time) on January 1. Then it will work again. And it did.

How can a mistake repair itself overnight?

## The loop

The player had to turn a number of days into a year. Day 1 was January 1, 1980. The code was published soon afterwards, and many people studied it. Here it is in C#, with one addition of ours: after 1,000 rounds it gives up and tells us.

{{code 02/DaysToYear/Program.cs 7-29}}

The idea is simple. As long as more than one year of days is left, subtract a year and count one year up. A leap year has 366 days, so it gets a branch of its own.

{{code 02/DaysToYear/Program.cs 1-5}}

{{output daystoyear}}

It works the day before and the day after. On December 31, it goes around forever.

::: example The trace explains it
On December 31, 2008, the loop has counted up to the year 2008, and 366 days are left.

| Question | Answer |
|---|---|
| Is 366 more than 365? | Yes, so go into the loop |
| Is 2008 a leap year? | Yes |
| Is 366 more than 366? | **No**, so do nothing |
| Is 366 more than 365? | Yes, so go into the loop again … |

Nothing has changed, so nothing will ever change.
:::

{{sim zune}}

## Which property was missing?

An algorithm must come to an end. This loop had one state in which it made no step forward.

::: rule Progress
A loop makes **progress** if each round brings it closer to its end. Here, the number of days must get smaller in *each* round.
:::

::: idea One question for each loop
**What makes this loop end?** Try to answer it in one sentence. For a loop through a list: “`i` grows by 1 in each round, and it stops at the end of the list.” If you cannot find such a sentence, look closer.
:::

The repair makes the code shorter:

{{code 02/YearRight/Program.cs 1-12}}

The condition in line 4 and the subtraction in line 6 now use the same number: the days of *this* year. Whenever the loop goes on, it subtracts something.

::: why
Why did nobody find this before the players were sold? The mistake shows itself only on the last day of a leap year. That is one day in about four years. The model came out in November 2006, so December 31, 2008 was the first such day in its life. A test on an ordinary day would never have shown it. A test for exactly this date takes a second.
:::

## What we can learn

- **Test the edges of the calendar:** December 31 and January 1, February 28 and 29, leap years and ordinary years. The year 2100 will *not* be a leap year.
- **Do not calculate dates yourself** if you can avoid it. In .NET, `DateOnly` and `DateTime` know the calendar.
- **Give important loops a limit.** Our copy stops after 1,000 rounds and says so. A frozen device says nothing.

::: mistakes
- **“It happens only once in four years.”** On that day, it happens to all affected devices at the same time.
- **Trusting code because it looks simple.** This loop has fewer than 20 lines.
- **Repairing only the number.** Changing `> 366` to `> 365` ends the loop, but then December 31 becomes day 0 of the next year. Trace your repair too.
:::

## Quick check

{{ask ch2-10}}

You can write the repaired loop yourself in the [practice](practice.md#programs).

## Explain it yourself

{{tell ch2-10}}

## Sources

- Microsoft’s statement and advice, as reported by ABC News and PC World: [Microsoft Says Leap Year Bug Caused Zune Failures](https://abcnews.go.com/Technology/PCWorld/story?id=6558333) and [Microsoft’s Official Fix for Failing Zunes](https://abcnews.go.com/Technology/PCWorld/story?id=6561472).
- The code of the loop: [Tom’s Guide](https://tomsguide.com/us/Zune-Media-Player-Bug,news-3236.html).
