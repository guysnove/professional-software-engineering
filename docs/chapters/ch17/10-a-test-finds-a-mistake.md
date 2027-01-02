---
chapter: 17
lesson: 10
needs:
  - "17.9 gaps"
  - "10.3 observer"
  - "16.2 who catches it"
---

# TaskFlow: a test finds a mistake

We now filled the white spots, one rule at a time: does the project exist? Who gets an e-mail? When does the lock end? Most of the tests were green at once, and after we had broken the code for a moment, red. Then we came to the announcer.

## A question that nobody had asked

If Ana completes a task, three things happen: it is saved as done, `TaskEvents` announces it, and observers react (10.3). While writing the test, a question came up: **what if an observer fails?**

What *should* happen is clear as soon as you say it out loud: the task *is* done. Somebody who only wanted to hear about it must not change this. So we wrote that down:

{{code taskflow-ch17/TaskFlow.Tests/Unit/CompleteTaskTests.cs 33-45}}

```text
RED   ABrokenListener_DoesNotStopTheOthers_AndTheTaskIsDone
      System.TimeoutException : The database did not answer.
```

A real mistake. Ana clicks on “Done”. The task is saved. Then a query for the notifications fails, and Ana sees an error page. She tries again. And all observers after the broken one learn nothing.

## The repair

{{code taskflow-ch17/TaskFlow.Application/Notifications/TaskEvents.cs 12-25}}

The same rule as for the channels (10.2), now one step earlier. Catch here, because here we can do something useful: write it down, and go on with the next one (16.2).

::: rule A mistake gets a test
Before you repair a mistake, write a test that shows it. It is red, then you repair, and it turns green. And it stays there, so that the mistake cannot come back unnoticed.
:::

{{sim announcer}}

## The result

| | Before | Now |
|---|---|---|
| Tests in the folder `Unit` | 84 (some with a database) | 92 (none with one) |
| Time for them | 3 seconds | 1 second |
| Lines of the rules that they run | 65 % | 76 % |
| All tests | 157 | 180 |
| Mistakes found | | 1 |

The last line is the one that counts.

::: example A page about testing
`docs/testing.md` now says what belongs into which folder, which stand-in we take when, and that there is no number we have to reach. And a small test checks that nobody uses a database or the real clock in `Unit`. So the page cannot become a lie.
:::

::: why
Why had nobody noticed the mistake? Because the query almost never fails. All tests, and also all of us while trying it out, took the sunny way. Mistakes like to live where seldom anybody goes: in the `else`, in the `catch`, at the edge. To fill white spots means going there on purpose.
:::

::: mistakes
- **Repairing first, and then writing the test.** Did it ever fail? You will not find out.
- **Writing a test only for the case that was reported.** Look at its neighbors, too: where else do we call somebody who may fail?
:::

## Quick check

{{ask ch17-10}}

## Explain it yourself

{{tell ch17-10}}
