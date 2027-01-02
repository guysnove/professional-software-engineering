---
chapter: 30
lesson: 3
needs:
  - "19.6 tests for the tests"
  - "29.11 expect the good news"
---

# A green line can lie

The smoke detector on the ceiling has a small button: “Test”. You press it, and it howls terribly. Now you know that it works. Without this button, you would only know that it has been silent so far. A broken one is silent, too.

## What happened to us

When `review.sh` ran for the first time, all 14 lines were green at once. At **once**! That is suspicious. So we looked at the lines one by one. This was one of them:

```text
ok       each requirement has a test        Tests for unknown requirements: none
```

Read it slowly. On the left, we claim something about requirements without a test. On the right, there is something about tests without a requirement. This is not the same! And when we looked up the whole output, it said, a line further up:

```text
45 of 52 requirements have a test.
```

Seven had **none**. They belong to the teams, which are not built yet, so that is all right. But our line said “each”, and it was green. It was simply not true.

::: rule Test the test
Before you rely on a check, let it fail once, on purpose. If it cannot turn red, it is a decoration.
:::

Now it says what is true, “45 of 52 … The others are not built yet”, and it turns red if something that **is** built has no test.

{{sim greenlie}}

## The second one

Then we had a look at “no known holes”. The command lists packages with a known security hole. Our script looked for the sign `>` in the output, and if it found none: “ok”.

First, we tested whether it can turn red. We made a small project with an old package that has a known hole. It was found. Good! And then the other question: what if the command **could not ask**, because the network is down? Then there is an error message in the output, and no `>`. So: “ok, no known holes”. At GitLab, it was exactly like this: silence was taken for good news (29.11).

{{code taskflow-ch30/tools/review.sh 13-13}}

Now it waits for the good news. All five projects must say themselves that nothing was found.

## Three ways in which a check lies

1. It checks **something else** than what it says.
2. It is green if it **could not check** at all.
3. It is green because there was **nothing** to check: 0 tests, 0 failures. All passed!

::: example The three-minute exercise
Take the most important automatic check in your project. Break the thing that it is supposed to protect, on purpose, in a copy. Does it turn red? How long does it take? Does the message say what is wrong? In many projects, this small exercise finds at least one check that has been asleep for a long time.
:::

::: why
Is this not endless? Who tests the test of the test? No: you do not have to prove that a check is perfect. You only want to have seen **once** that it can say both “yes” and “no”. That is the difference between an instrument and a picture of an instrument. With test-first (19.1), this happens by itself, because you see each test red before it turns green.
:::

::: mistakes
- **Being pleased if everything is green at the first try**, instead of becoming curious.
- **`|| true`** behind a command, “because otherwise the build is red”.
- **Not comparing the claim with the evidence.** They must be about the same thing.
:::

## Quick check

{{ask ch30-3}}

## Explain it yourself

{{tell ch30-3}}
