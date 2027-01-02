---
chapter: 21
lesson: 4
needs:
  - "21.1 the id of a commit"
  - "21.3 merge"
---

# Moving your work

You have written the third chapter of a common book. Meanwhile, somebody has rewritten the second one. Now you can add a note: “Chapters 2 and 3 were written at the same time.” Or you write your chapter once more, as if you had known the new second one from the beginning. The second way reads better. But what if somebody else has already copied your old chapter?

## Two ways to the same result

| | Merge | Rebase |
|---|---|---|
| Does | Joins the two lines with a new commit | Takes your commits and puts them, one by one, on top of the new state |
| The history | Shows what really happened | Is a straight line |
| Your commits | Stay as they are | Are **written anew**, and get new ids |

{{fig ch21-rebase | On the left, two lines that join. On the right, the own commit has moved to the end of the line and has a new name | Merge on the left, rebase on the right. The change is the same. The commit is not.}}

Why new ids? Because the id is calculated from the commit before, too:

{{code 21/Ids/Program.cs 4-14}}

{{output ids}}

The same change, the same message, and still another commit.

::: rule The golden rule
Rebase only commits that **nobody else** has. What others have fetched, you do not rewrite.
:::

{{sim moving21}}

## What happens if you do it anyway?

The others have your old commits, and now new ones with the same content appear. Git sees two different things. Everything is there twice, there are strange conflicts, and your `push` is rejected. Then somebody takes `--force`, and the work that a colleague has pushed meanwhile is gone.

If a pushed branch belongs to you alone: `git push --force-with-lease`. It refuses if somebody else has been there in the meantime. And never on `main`.

::: example Tidying up before you show it
Ana has made five commits: “Add the currency”, “typo”, “typo again” … Nobody has them yet. So she tidies up:

```text
git commit --fixup HEAD~2              belongs to the commit two before the last one
git rebase --interactive --autosquash main   puts both together
```

Afterward, there is one clean commit. This is like reading a letter once more before you put it into the envelope.
:::

::: why
Do you need rebase at all? No. You can work for years with merge only, and nothing will break. With “squash and merge”, a tidy history comes into being anyway. But you will meet it in many teams. And then it is good to know why everybody gets so nervous about `--force`.
:::

::: mistakes
- **Rebasing `main`.**
- **Expecting no conflicts.** The same places are still the same. With a rebase, you meet them commit by commit.
- **`git push --force`** because Git “is being difficult”. It is trying to tell you something.
:::

## Quick check

{{ask ch21-4}}

## Explain it yourself

{{tell ch21-4}}
