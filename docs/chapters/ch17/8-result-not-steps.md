---
chapter: 17
lesson: 8
needs:
  - "17.7 stand-ins"
  - "9.2 refactoring keeps the behavior"
---

# The result, and not the steps

You ask a friend to buy bread. Afterward, you check: is there bread on the table? Good. Another person checks: did you take the left street? Did you enter the shop with your right foot? Did you pay in coins? Next time, your friend finds a shorter way, and gets into trouble, although the bread is on the table.

## A test that forbids tidying up

```csharp
// How it is done
repository.Received(1).FindAsync(7);
repository.Received(1).LoadStepsAsync(7);
logger.Received(1).Log("Found task 7");

// What comes out
Assert.True(task.Done);
```

The upper part is red as soon as somebody loads the steps together with the task. This would be *better*, and the user would notice nothing.

::: rule Check what others notice
Check what comes **out**: a return value, a changed state, a message that is sent. Do not check **how** it came about.
:::

A good question: “Would this test stay green if I tidied up the code without changing what it does?” If not, it holds on to the wrong thing.

{{sim bread}}

## When is the call itself the result?

If it goes **out**, and somebody notices it:

- An e-mail is sent, exactly one.
- A payment is made, and not made twice.
- The slow service was *not* asked, because speed is the requirement.

## Two schools

| | Replace everything | Replace only what is slow or outside |
|---|---|---|
| A “unit” is | One class | One behavior, perhaps with three classes |
| If it is red | You know the class | You know the rule |
| When tidying up | Many tests must be changed | The tests stay |

You will meet both, and both have good reasons. TaskFlow does mostly the one on the right.

::: example A rule and its checker
`NewTaskChecker` asks all rules. Should its test get invented rules, or the real ones? We have both: one test with two invented rules, because it is about the *order* (first errors, then warnings). And for the real ones, each rule has its own tests.
:::

::: why
Why do so many tests check the steps, if it is such a bad idea? Because it is easy. With a library, you write `Received` in a few seconds, and everything is “covered”. The bill comes at the first tidying up: 40 red tests, and not a single mistake. After that, people say: “Tests only hold us up.” With such tests, they are right.
:::

::: mistakes
- **Checking each call, “to be safe”.** You write the code down a second time.
- **Checking the log.** It is for people, and may change. Unless a requirement demands the entry.
- **The opposite: checking so little that anything goes** (17.5).
:::

## Quick check

{{ask ch17-8}}

## Explain it yourself

{{tell ch17-8}}
