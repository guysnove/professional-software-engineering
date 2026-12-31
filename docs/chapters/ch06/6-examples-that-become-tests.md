---
chapter: 6
lesson: 6
needs:
  - "6.5 user stories"
  - "2.1 examples before the program"
---

# Examples that become tests

“I want a reminder two days before a task is due.” That sounds clear. The task is due on Thursday. Do I get one reminder on Tuesday, or one on Tuesday and another on Wednesday? What if I finish it on Monday? What if the date is moved? One concrete example answers more than a page of careful words.

## Given, when, then

::: rule Acceptance criteria
**Acceptance criteria** say when a story is finished. A common form has three parts. **Given** a situation, **when** something happens, **then** this is the result.
:::

For the reminder, the team wrote these together with Maya:

1. **Given** Sam’s task is due on Thursday, **when** it is Tuesday, **then** Sam gets one reminder.
2. **Given** Sam was already reminded of this date, **when** it is Wednesday, **then** there is no second reminder.
3. **Given** the task is finished, **when** it is Tuesday, **then** there is no reminder.

Real names, real days. Nobody has to imagine anything.

{{sim reminder}}

## From an example to a test

Each example becomes one test. This is the rule as a method:

{{code 06/Remind/Program.cs 12-18}}

And these are the examples:

{{code 06/Remind/Program.cs 1-10}}

{{output remind}}

Look at the third line: “the date has moved: remind again”. Maya had not said anything about this. The question came up while somebody wrote the test. So the team asked her, and she said yes. **Writing examples finds questions.**

## Weak and strong examples

| Weak | Strong |
|---|---|
| Reminders work correctly. | Given a task due on Thursday, when it is Tuesday, then one reminder. |
| Users do not get too many messages. | Given a reminder was sent for this date, then no second one. |
| Special cases are handled. | Name them: finished, no date, nobody works on it. |

::: idea Two people, one answer
A criterion is good when a tester and a developer look at the program and must give the same answer: it passed, or it failed.
:::

::: example Say what must not happen
“Given a task belongs to Sam, when Maya gives it to Lena, then Lena is notified.” Is something missing?

**And Sam is not.** Sentences about what must *not* happen are easy to forget, and users notice very quickly when they are missing.
:::

::: why
There are tools, such as Reqnroll for .NET, that can run sentences with “Given, When, Then” directly. This is useful if many people who do not program read them. It also means one more tool to take care of. TaskFlow uses normal tests with clear names, and that is enough for a small team.
:::

::: mistakes
- **Only the sunny day.** Ask: What if it is empty, late, twice, or not allowed?
- **Writing the criteria after the program.** Then they describe what was built, not what was needed.
- **Twenty criteria for one story.** Then the story is too large. Cut it.
:::

## Quick check

{{ask ch6-6}}

## Explain it yourself

{{tell ch6-6}}
