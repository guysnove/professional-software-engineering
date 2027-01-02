---
chapter: 16
lesson: 11
needs:
  - "16.10 the worker"
  - "10.9 a fake mail server"
---

# Tests for what happens later

Everything worked, the click was quick, and then an old test turned red: “Ana has chosen e-mail, and gets one.” It marked a task, looked into the folder, and the folder was empty. Was TaskFlow broken? No. The test had looked a moment too early.

## Ask again and again, with an end

The obvious repair is a pause of one second. But on a fast computer, this is one second wasted in each run. And on a slow one, it is not enough, and the test fails now and then, without a reason that anybody can find.

{{code taskflow-ch16/TaskFlow.Tests/Eventually.cs 8-18}}

::: rule Wait for the event, and not for the clock
Ask again and again in short steps until it has happened. And set a limit after which the test fails.
:::

If the e-mail is there after 30 milliseconds, the test goes on after at most a further 50. Five seconds pass only if something is really broken.

{{sim looking}}

## Make the bad case certain

How do you test what happens if a server hangs? With a server that hangs, each time:

{{code taskflow-ch16/TaskFlow.Tests/Unit/EmailWorkerTests.cs 18-27}}

- The first e-mail hangs. After 0.3 seconds, it is given up, and Ana gets hers.
- Another test stops the worker while an e-mail is hanging. It must be over within two seconds, and the log must say that three are missing.

## Has the test ever been red?

These tests were green at the first try. That sounds good, and proves little. So we broke the worker on purpose:

| We removed | What the tests said |
|---|---|
| The time limit | “Nothing came within 5 seconds.” |
| The token for the mail server | Two tests failed: one hangs, and stopping takes forever |

Now we know that they would notice it. Then we put both back.

::: example Turning the clock
The reminders run once an hour. No test waits for an hour. TaskFlow does not ask the computer for the time, but a `TimeProvider` (13.2), and in a test, you turn it yourself: `clock.Advance(TimeSpan.FromHours(1))`.
:::

::: why
What is so bad about a test that fails once in fifty runs? People get used to it. “Oh, that one. Run it again.” One day, it fails because something is really broken, and everybody says: “Oh, that one.” Such a test is worse than none. Repair it or delete it. Chapter 18 comes back to this.
:::

::: mistakes
- **`Task.Delay(1000)` and then look.** Too long and too short at the same time.
- **Forgetting `await` in a test.** It is green before the work has even begun.
- **A test without a limit.** If something hangs, the whole run hangs.
:::

## Quick check

{{ask ch16-11}}

## Explain it yourself

{{tell ch16-11}}
