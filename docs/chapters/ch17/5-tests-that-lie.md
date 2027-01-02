---
chapter: 17
lesson: 5
needs:
  - "17.3 prepare, do, check"
  - "16.11 has it ever been red?"
---

# Tests that lie

The smoke detector on the ceiling has a green light. It has been green for three years. You feel safe. Then you take it down to paint the ceiling, and see that the sensor is still covered with its plastic film from the shop. The light has only ever told you that the battery is full.

## Four tests, one mistake

Members should pay 5 percent less. Somebody has mixed this up, and they pay 5 percent **more**:

{{code 17/Lies/Program.cs 1-7}}

{{output lies}}

Three tests are green, although the rule is wrong.

1. The first one **checks nothing**. It only notices a crash.
2. The second one **calculates in the same way** as the code, with the same mistake.
3. The third one checks something that is almost always true.

::: rule Seen in red
Trust a test only after you have **seen it fail**. Write it before the code, or break the code for a moment. And write what you expect as a **plain number**, and not as a formula.
:::

{{sim detector}}

## Two more that deceive you

**The test that gives up too early.** An asynchronous check without `await` is over before it has begun:

```csharp
Assert.ThrowsAsync<ArgumentException>(() => PriceAsync(-1));          // always green
await Assert.ThrowsAsync<ArgumentException>(() => PriceAsync(-1));    // right
```

**The test that depends on the day.** It checks that a coupon “until December 31, 2026” is valid, with the real clock. Green for months. On New Year’s morning, it is red, and nobody has changed anything. So: a clock that the test turns itself (13.2).

::: example One test that knows too much
```csharp
Assert.Equal("Sorry! Your title needs between 3 and 80 characters. Try again?", message);
```

Is the rule “the title needs 3 to 80 characters”, or is it each comma? If somebody makes the text friendlier, the test turns red, although nothing is broken. Check what matters: `Assert.Contains("3 to 80", message)`.
:::

::: why
Is a test that lies worse than none? Yes. Without a test, you know that you do not know anything. With a lying one, you feel safe and look somewhere else. And it costs time each day: it runs, it has to be read, and it is changed along with everything else.
:::

::: mistakes
- **Repairing the test when it is red**, and not first asking who is right.
- **Writing down what the code says at the moment** as “expected”, without thinking. This pins it (1.8), and does not check it.
- **A test that is red “now and then”.** It lies, too, only at irregular times.
:::

## Quick check

{{ask ch17-5}}

## Explain it yourself

{{tell ch17-5}}
