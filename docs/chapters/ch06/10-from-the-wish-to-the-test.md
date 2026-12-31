---
chapter: 6
lesson: 10
needs:
  - "6.3 requirements with an id"
  - "6.6 an example becomes a test"
---

# From the wish to the test

TaskFlow has 75 tests. Which of its promises do they check? And which promise is checked by no test at all? Until now, nobody could say. The answer was spread over two books, a few comments and somebody’s memory. In this lesson we write it down, and then we let a small program look for the gaps.

## A thread through everything

::: rule Traceability
**Traceability** means that you can follow a requirement in both directions: back to the person who needs it, and forward to the code and the tests.
:::

It answers three practical questions:

- **Why is this code here?** Follow the thread back. Then nobody deletes it by mistake.
- **Is this requirement really done?** Follow it forward to the tests.
- **What does this change touch?** You see it before you start.

In some fields, such as medical devices and aircraft, such a thread is demanded by rules. For all others, it is a simple way to keep promises and code together.

## Step 1: write down what TaskFlow does

TaskFlow had no list of requirements. So we made one, by reading the code and both books:

{{code taskflow-ch06/docs/requirements/current.md 6-12}}

It is a simple text file, and it lives next to the code. When the code changes, the same review also sees the change of the list.

## Step 2: put the id on the test

In our tests, `Trait` attaches a label to a test or to a whole class:

{{code taskflow-ch06/TaskFlow.Tests/Unit/TaskSearchTests.cs 6-12}}

This does not change what a test does. But now everybody who reads the test knows why it exists. You can also run just the tests for one requirement:

```text
dotnet test --filter "Req=FR-DUP-1"
Passed!  - Failed:     0, Passed:    13, Skipped:     0, Total:    13
```

“Does the warning for repeated tasks still work?” One line, a few seconds, and you have the answer.

{{sim thread}}

## Step 3: let a program look for gaps

A list that is compared by hand is soon out of date. So we wrote a program of about 40 lines, [tools/trace.cs](https://github.com/guysnove/professional-software-engineering/blob/main/code/taskflow-ch06/tools/trace.cs). It reads the ids from the document and the labels from the tests. This is the heart of it:

{{code taskflow-ch06/tools/trace.cs 5-14}}

The first report of our labeled tests had these lines in it:

```text
FR-TASK-1    NO TEST YET
NFR-SEC-4    NO TEST YET
...
Test classes without a requirement: TaskInputTests
```

::: example Two gaps, two different reasons
**FR-TASK-1**, the rule for titles, *had* tests: `TaskInputTests`. Somebody had just forgotten the label. The last line of the report gave it away.

**NFR-SEC-4** says that one address can try to sign in at most five times in a minute. It was in the code, but no test checked it. If somebody had removed it by mistake, nobody would have noticed.
:::

We added the label, and we wrote the missing test:

{{code taskflow-ch06/TaskFlow.Tests/Integration/SignInRateLimitTests.cs 24-40}}

Now all 15 requirements of today’s TaskFlow have a test. The 10 planned ones for teams have none yet, and the report says so. Together there are 76 tests, and all pass.

## Step 4: from requirements to tasks

The analysis for Maya’s team is [written down](https://github.com/guysnove/professional-software-engineering/blob/main/code/taskflow-ch06/docs/requirements/teams-and-notifications.md), but not built. Before somebody starts, the stories are cut into tasks: small ones, each with the id that it serves, and the risky ones first. Here, privacy comes first, because a mistake there would show the work of clients to strangers.

::: why
A label on a test proves that somebody *meant* to test the requirement. It does not prove that the test is good. The program counts labels and does not read tests. So use it to find gaps, and use a review to judge the quality.
:::

::: mistakes
- **A list of requirements in a program that nobody opens.** Keep it next to the code.
- **Using an old id for something new.** Then old notes point at the wrong thing.
- **Hiding the gaps.** “No test yet” is useful information. It is the next piece of work.
:::

## Quick check

{{ask ch6-10}}

## Explain it yourself

{{tell ch6-10}}
