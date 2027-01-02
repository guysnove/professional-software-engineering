# How we work together

What we build next, and when it is done, is in [how we plan](docs/planning/README.md).

## A change, step by step

1. `git switch main`, `git pull`, and then `git switch -c feature/show-overdue`. One branch for one change, for a few days at most.
2. Small commits. Push early, also if it is not finished.
3. Read your own difference first. Then open a pull request, and fill in the questions.
4. The automatic checks must be green, and somebody else must have read it.
5. “Squash and merge”: one change becomes one commit on `main`. Delete the branch.

`main` can be delivered at any time. Nobody pushes to it directly.
Your own branch may be rebased as long as nobody else works on it. Never rewrite what others have already.

## Commit messages

```text
Show only the overdue tasks

Ana has 60 open tasks and looks for the late ones each morning.
A task that is due today is not overdue yet.

FR-LIST-2
```

The first line completes the sentence “If you take this commit, it will …”: at most 72 characters, a capital letter, no period.
After an empty line, say **why**. What was changed can be seen in the difference.
`git config core.hooksPath tools/hooks` switches on a check for this.

## Reviews

| Begin with | Meaning |
|---|---|
| **must:** | This has to change before we merge |
| **question:** | I do not understand it yet |
| **idea:** | You decide |
| **nit:** | A trifle |
| **nice:** | Do more of this |

Talk about the code, and not about the person. Say why. Answer within one working day.
If you have written back and forth twice, talk to each other.
