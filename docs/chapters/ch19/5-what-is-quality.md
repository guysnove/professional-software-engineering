---
chapter: 19
lesson: 5
needs:
  - "1.2 what good software is"
  - "7.3 counting the paths"
---

# What is quality, and can you measure it?

You ask a friend how his vacation was. “The temperature was 27.4 degrees, we walked 11.2 kilometers a day, and the hotel had 214 rooms.” All the numbers are right. Do you know now whether it was nice?

## Many sides

In Chapter 1, you got to know the sides of good software: it does the right thing, it is quick, it is safe, it can be changed, and so on. There is even an international standard with such a list (ISO/IEC 25010). No single test and no single number measures all of it.

## Numbers that ask questions

| Number | It tells you | It does not tell you |
|---|---|---|
| Mistakes that **users** have found | How much slips through | Why |
| Coverage (17.9) | Where no test has ever been | Whether anything was checked |
| Mistakes that the tests notice (next lesson) | Whether the tests are awake | Whether the rule itself makes sense |
| Tests that are red now and then (18.8) | Whether anybody still believes in red | |
| Paths through a method (7.3) | Where many cases lie hidden | Whether they are necessary |

The first one is the most important one, and it comes the latest. All others are early signs.

::: rule Numbers ask, people answer
Use a number to ask a **question**: “Why did it go up?” Do not use it as a **goal**. As soon as somebody is measured by it, the number gets better, and the software does not.
:::

{{sim scoreboard}}

## The earlier, the cheaper

Quality does not come from testing at the end. It comes from many small nets, one behind the other:

1. The compiler and the analyzers, while you are typing
2. Your small tests, after each change
3. All tests and the checks on the server (Chapter 24)
4. A second pair of eyes (Chapter 21)
5. A look at the running program (Chapter 29)

Each net has holes. But the holes are in different places.

::: example Counting paths
```csharp
if (minutes <= 30 || isMember && !isWeekend) return 0;
```

Start with 1. Add 1 for the `if`, 1 for `||`, and 1 for `&&`. Four paths through a single line. So you need about four examples. If a method comes to 15, do not only write 15 tests. Ask whether it wants to be three methods.
:::

::: why
Why not simply have somebody in the team who is responsible for quality? Then it is *his* job, and no longer yours. He finds at the end what you could have avoided at the beginning. People who know a lot about testing are worth gold, if they help **all** others to do it better, and not if they search through the heap at the end.
:::

::: mistakes
- **Comparing teams by numbers.** Each one counts differently.
- **Measuring what is easy to measure**, such as the number of lines.
- **A wall of numbers** at which nobody looks.
:::

## Quick check

{{ask ch19-5}}

## Explain it yourself

{{tell ch19-5}}
