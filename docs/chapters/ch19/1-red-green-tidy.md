---
chapter: 19
lesson: 1
needs:
  - "17.3 prepare, do, check"
  - "9.2 small steps"
---

# Red, green, tidy up

A carpenter wants to build a shelf for a niche. He can build it first and then look whether it fits. Or he can cut a stick to the exact width of the niche first. Then he holds the stick against each board. He knows at each moment whether it is right, and when he is done.

## Three steps, again and again

**Test-driven development**, TDD for short, was made known by Kent Beck in the years around 2000. It is a small circle:

::: rule Red, green, tidy up
1. **Red:** write **one** small test for the next thing that the program should be able to do. Run it, and see it fail.
2. **Green:** write the **simplest** code that makes it green. It may be ugly.
3. **Tidy up:** now that everything is green, make the code better. The tests stay green all the time.
:::

One round takes a few minutes, and not an hour.

{{fig ch19-circle | A circle with three stations: red, green, tidy up. An arrow leads from each station to the next one and back to the beginning | One small round. Then the next example.}}

## What you get from it

- There is no code without a test, because each line was written for a test.
- You know at each moment what is broken: what you have typed in the last two minutes.
- You use your code **before** it exists. So you notice early if it is awkward to use.
- You know when you are finished: the list is empty, and everything is green.

{{sim circle}}

::: example The first round
You want to calculate the price of a parking garage. The first half hour is free.

```csharp
Test("the first half hour is free", () => Equal(0, Fee(30)));
```

Red: there is no `Fee`. The compiler says so. This counts as red. Now the simplest code:

```csharp
static int Fee(int minutes) => 0;
```

Green. This is silly, of course. But the next example will force you to write more.
:::

::: why
Why first the test, if the same lines are there in the end? Because you are asking a different question. Afterward, you ask: “What does my code do?”, and test just this. Before, you ask: “What *should* it do?” If you write the test afterward, you easily forget the cases that you had forgotten in the code, too.
:::

::: mistakes
- **Ten tests at once**, and then the code for all. Then ten are red, and you do not know where to begin.
- **Leaving out the third step.** Then you get a heap of simplest solutions.
- **Tidying up while something is red.** Then you no longer know which of the two was the reason.
:::

## Quick check

{{ask ch19-1}}

## Explain it yourself

{{tell ch19-1}}
