---
chapter: 17
lesson: 3
needs:
  - "17.2 unit test"
  - "C# 26 Fact and Theory"
---

# Prepare, do, check

A good recipe has three parts. First, everything is on the table. Then comes the one thing that matters. Then you taste it. If somebody writes “add the flour, taste it, turn on the oven, taste it again, find the eggs”, nobody can follow, even if the cake turns out well.

## Three parts

{{code 17/FirstTests/Program.cs 1-10}}

{{output firsttests}}

::: rule Prepare, do, check
1. **Prepare:** build what you need, and only this.
2. **Do:** exactly **one** thing.
3. **Check:** compare with what you expected.
:::

In English books, you find it as *arrange, act, assert*.

One is red. Read the message: for ten pens, there should be a discount, and there is none. This is the rule. Do you see it? Change it in the program above, and run it again.

{{code 17/FirstTests/Program.cs 25-26}}

(Here, `Test` and `Equal` are four lines of our own, so that the program runs on this page. In a real project, xUnit does this for you, with `[Fact]` and `Assert.Equal`.)

{{sim threeparts}}

## The name is the message

Months later, somebody sees only this line in red:

| Name | What he learns |
|---|---|
| `Test7` | Nothing |
| `PriceTest` | It has something to do with the price |
| `TenPens_Are10PercentCheaper` | The rule, the case, and what should come out |

Write the name as a **sentence about the rule**: situation, and result. Do not name the method. It may have another name tomorrow, and the rule stays the same.

## The same rule, several cases

{{code taskflow-ch17/TaskFlow.Tests/Unit/AccountRulesTests.cs 23-40}}

Two rules, two cases each. With `[Theory]`, each line counts as a test of its own. If one is red, you see which.

::: example Choose the right check
| Better | Than | Because |
|---|---|---|
| `Assert.Equal(95, price)` | `Assert.True(price == 95)` | “Expected 95, got 105”, and not only “expected True” |
| `Assert.Single(list)` | `Assert.True(list.Count == 1)` | It shows what was in the list |
| `await Assert.ThrowsAsync<…>(…)` | `try` and `catch` in the test | Without an exception, the test is red |
:::

::: why
Why only *one* thing in the middle? If a test creates a task, changes it, deletes it and checks after each step, then it tells you at the first mistake: red. What about the other steps? Unknown. And what was the rule? Nobody can tell. Three tests with three names are longer, and worth more.
:::

::: mistakes
- **An `if` or a loop in a test.** Who tests the test? Write out what you expect.
- **Much preparation.** If you need 30 lines before the first step, the code wants too much. See lesson 6.
- **Comments such as `// arrange`** in a test of three lines. An empty line is enough.
:::

## Quick check

{{ask ch17-3}}

## Explain it yourself

{{tell ch17-3}}
