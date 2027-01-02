---
chapter: 17
lesson: 7
needs:
  - "13.9 the family of stand-ins"
  - "17.6 hand in what you need"
---

# The right stand-in

In a movie, the hero does not jump from the roof himself. For the jump, there is a stuntman. For the lighting test, somebody of the same height is enough. For a scene from behind, a wig does it. Nobody would hire the stuntman for the lighting test. It depends on what the scene needs.

## Answers, or traces?

You met the family in lesson 13.9. Now: which one do you take? Ask what your code does with the helper.

::: rule Two kinds of helpers
Your code **asks** the helper something: take a **stub** or a **fake**, which answers. Your code **tells** the helper to do something: take a **spy**, which remembers it.
:::

{{code 17/StandIns/Program.cs 1-26}}

{{output standins}}

The checkout has both kinds. It *asks* for the discount, and it *tells* the mail service to send a receipt.

- The **stub** says “20”. That is all it can do.
- The **spy** keeps a list. Afterward, the test looks into it.
- The third one raises an **alarm** if it is asked. With this, we check that it is *not* asked.
- The **fake** really keeps coupons, and even ignores capitals, as the real one does.

{{sim casting}}

## By hand, or with a library?

For a stub with one answer, a library such as **NSubstitute** saves you the class:

{{code taskflow-ch17/TaskFlow.Tests/Unit/NewTaskRulesTests.cs 27-47}}

`Substitute.For<…>()` builds a stand-in. `Returns` gives it an answer. `DidNotReceive` checks that nobody has asked. This is right here, because “do not ask the database without a reason” is the rule.

For things that *behave* like something, a fake by hand is better. You write it once, and use it in many tests.

::: example Two fakes in TaskFlow
`InMemoryTaskRepository` has existed since the first book. New is `FakeAccountStore`: 40 lines, a list with accounts. With it, the tests for signing in no longer need a database. And the password hasher is replaced by a stub, because the real one is slow **on purpose** (as a protection against guessing).
:::

::: why
How do we know that the fake behaves like the real one? We do not know it from the small tests. If the fake ignores capitals and the real database does not, all small tests are green, and the program is wrong. So there are still a few tests with the real database, which check just this. They have moved to the folder `Integration`.
:::

::: mistakes
- **A stand-in for a simple value class.** Take the real one. It is quick and right.
- **A stand-in for what you do not own**, such as `DbContext`. You would only test your idea of it.
- **More preparation for stand-ins than test.** Then the class has too many helpers (13.7).
:::

## Quick check

{{ask ch17-7}}

## Explain it yourself

{{tell ch17-7}}
