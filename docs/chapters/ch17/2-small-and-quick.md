---
chapter: 17
lesson: 2
needs:
  - "17.1 courage"
  - "11.5 one decision in one place"
---

# Small and quick

The car does not start. You can push it into the garage and say “Something is broken”. Or you can check: is the battery charged? Is there gas in the tank? Does the key fit? Each question takes ten seconds, and each answer tells you exactly where to go on.

## What is a unit test?

::: rule Unit test
A **unit test** checks **one rule**, alone, in milliseconds. It needs no database, no web server, no network and no real clock. It gives the same answer each time.
:::

“Unit” does not mean “one method”. If a rule uses three small methods, one test for the rule is fine.

## Many small ones, a few large ones

{{fig ch17-pyramid | A pyramid: many small tests below, fewer with several real parts in the middle, and very few through the browser at the top | The test pyramid. The higher up, the slower, and the less exactly does a red test show the place.}}

| | Small | Large |
|---|---|---|
| Checks | One rule | Whether the parts fit together |
| Takes | Milliseconds | Up to several seconds |
| If it is red | “This rule is wrong” | “Somewhere in here” |
| Cannot tell | Whether the parts fit | Where exactly it is |

You need both. This chapter is about the lower part, and Chapter 18 about the upper one.

{{sim pyramid}}

## Five properties

**Quick**, so that you run it all the time. **Alone**, so that no test needs another one, or an order. **Repeatable**: the same today, tomorrow, and on another computer. **It decides itself:** green or red, and nobody has to read anything. **Written in time**, while you still know the rule.

::: example In TaskFlow
The folder `Unit` contains 92 tests, and they take about a second. All 180 together take 16 seconds. While you work, you run the small ones after each change, and all of them before you hand something in.

Two files in it used a database until today. They were good tests, but in the wrong folder. We moved them. Since then, a test of its own watches over the folder.
:::

::: why
Is a large test not better, because it checks everything at once? It checks that one way through the program works. Imagine five rules with four cases each. Through the browser, you would need up to 4 × 4 × 4 × 4 × 4 = 1,024 ways for all combinations. Rule by rule, 20 small tests are enough, and then a few large ones to see whether the rules are really asked.
:::

::: mistakes
- **Only large tests.** They are slow, so nobody runs them. And if one is red, the search begins.
- **Only small tests.** Every part is right, and the door does not fit into the frame.
- **Tests that need an order:** the second one uses what the first one has saved. xUnit does not promise any order.
:::

## Quick check

{{ask ch17-2}}

## Explain it yourself

{{tell ch17-2}}
