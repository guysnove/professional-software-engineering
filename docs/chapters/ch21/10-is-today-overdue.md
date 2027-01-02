---
chapter: 21
lesson: 10
needs:
  - "21.2 one branch, one change"
  - "21.9 question, idea, nit"
---

# TaskFlow: is today overdue?

TaskFlow should show only the overdue tasks, if somebody wants it. A small wish: one line of code, one link on the page. We use it to play through the whole way once, with all the agreements from this chapter.

## Written down

First, the agreements themselves. In `CONTRIBUTING.md`, there is now one page: how a change goes from the branch to `main`, what a good message looks like, and which words we use in reviews. GitHub shows this file to everybody who opens a pull request for the first time.

Beside it, two small helpers:

- `.github/CODEOWNERS` says **who must be asked** if certain files change: for migrations, somebody who knows the database, and for `docs/security`, somebody who knows about security.
- A *hook*, a small program that Git runs before each commit. Ours reads the message:

```text
> git commit -m "WIP"
Commit refused: say what you have changed.
  WIP
```

A hook is a program, so it has tests. Ten messages, and for each one, whether it should get through.

## The change

On the branch `feature/show-overdue`, first a red test, and then one line:

{{code taskflow-ch21/TaskFlow.Application/Services/TaskListQuery.cs 12-16}}

## The question

In the review, there was one comment:

> **question:** Is a task that is due *today* overdue? I think it is not, and the code says so, too. But no test would notice if somebody turned it around.

The one who had written it *knew* the answer. So he had not seen that it was not written anywhere. He did not answer with an explanation, but with a line in the test and a sentence in the requirement:

{{code taskflow-ch21/TaskFlow.Tests/Unit/TaskListQueryTests.cs 48-57}}

::: rule Answer with code
If a question comes up in the review, others will have it, too. Put the answer where the next one will look for it: into a test, a name, a comment or a requirement.
:::

{{sim wholeway}}

## Merged

“Squash and merge”: two commits become one. The message keeps the decision: “A task that is due today is not overdue yet.” Whoever asks the history about this line in two years (21.7) finds the sentence.

234 tests are green.

::: example What did it cost?
For one line of code: a branch, a test, a pull request, a question, a second commit. Perhaps half an hour. In return, a second person knows about it, a case is decided that would have led to a discussion later, and nobody has to ask why it is like this. For a typing mistake in a text, make it shorter. The way should fit the change.
:::

::: why
Is a hook not annoying? A little. This is why it is **voluntary**: Git does not copy hooks along when somebody clones a project, for good reasons of safety. Everybody switches it on for himself. What really has to hold is checked by the automatic build, and nobody gets around that.
:::

::: mistakes
- **Ten pages of agreements.** Nobody reads them. Ours has one.
- **Agreements that nobody keeps.** Delete them, or keep them.
- **A hook that runs all tests.** Then each commit takes a minute, and people switch it off.
:::

## Quick check

{{ask ch21-10}}

## Explain it yourself

{{tell ch21-10}}
